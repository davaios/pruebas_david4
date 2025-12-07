import { NextRequest, NextResponse } from "next/server"
import { headers } from "next/headers"
import { StripeService } from "@/services/stripe-service"
import { createClient } from "@supabase/supabase-js"

// Use service role for webhook processing
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  const body = await request.text()
  const headersList = await headers()
  const signature = headersList.get("stripe-signature")

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 })
  }

  let event

  try {
    event = StripeService.constructWebhookEvent(Buffer.from(body), signature)
  } catch (err) {
    console.error("Webhook signature verification failed:", err)
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object
        const customerId = session.customer as string
        const subscriptionId = session.subscription as string
        const metadata = session.metadata || {}

        // Create subscription record
        await supabase.from("subscriptions").insert({
          user_id: metadata.user_id || null,
          institution_id: metadata.institution_id || null,
          stripe_customer_id: customerId,
          stripe_subscription_id: subscriptionId,
          status: "active",
          plan: metadata.plan || "student",
          current_period_start: new Date().toISOString(),
          current_period_end: new Date(
            Date.now() + 30 * 24 * 60 * 60 * 1000
          ).toISOString(),
        })

        break
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object
        const status = subscription.status

        await supabase
          .from("subscriptions")
          .update({
            status:
              status === "active"
                ? "active"
                : status === "past_due"
                ? "past_due"
                : status === "canceled"
                ? "canceled"
                : "trialing",
            current_period_start: new Date(
              subscription.current_period_start * 1000
            ).toISOString(),
            current_period_end: new Date(
              subscription.current_period_end * 1000
            ).toISOString(),
            cancel_at_period_end: subscription.cancel_at_period_end,
          })
          .eq("stripe_subscription_id", subscription.id)

        break
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object

        await supabase
          .from("subscriptions")
          .update({
            status: "canceled",
          })
          .eq("stripe_subscription_id", subscription.id)

        break
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object
        const subscriptionId = invoice.subscription as string

        await supabase
          .from("subscriptions")
          .update({
            status: "past_due",
          })
          .eq("stripe_subscription_id", subscriptionId)

        // TODO: Send notification email to user

        break
      }

      case "invoice.payment_succeeded": {
        const invoice = event.data.object
        const subscriptionId = invoice.subscription as string

        await supabase
          .from("subscriptions")
          .update({
            status: "active",
          })
          .eq("stripe_subscription_id", subscriptionId)

        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Error processing webhook:", error)
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    )
  }
}
