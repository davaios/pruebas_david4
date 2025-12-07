import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-11-20.acacia",
})

export const PLANS = {
  student: {
    name: "Estudiante",
    price: 5,
    priceId: process.env.STRIPE_STUDENT_PRICE_ID!,
    features: [
      "Acceso a 1 ruta de aprendizaje",
      "Ejercicios con IA",
      "Dashboard de progreso",
      "Certificados digitales",
    ],
  },
  pro: {
    name: "Pro",
    price: 15,
    priceId: process.env.STRIPE_PRO_PRICE_ID!,
    features: [
      "Acceso a todas las rutas",
      "Ejercicios ilimitados con IA",
      "Interfaces efímeras personalizadas",
      "Soporte prioritario",
      "Análisis avanzado de progreso",
    ],
  },
  institution: {
    name: "Institución",
    price: 3,
    priceId: process.env.STRIPE_INSTITUTION_PRICE_ID!,
    features: [
      "Todo de Pro",
      "Panel de administración",
      "Gestión de estudiantes",
      "Reportes personalizados",
      "Integración LMS (LTI)",
      "Soporte dedicado",
    ],
    perStudent: true,
    minStudents: 50,
  },
}

export class StripeService {
  /**
   * Create a Stripe customer
   */
  static async createCustomer(email: string, name?: string) {
    return stripe.customers.create({
      email,
      name,
      metadata: {
        platform: "mda-150",
      },
    })
  }

  /**
   * Create a checkout session for subscription
   */
  static async createCheckoutSession({
    customerId,
    priceId,
    successUrl,
    cancelUrl,
    metadata,
  }: {
    customerId: string
    priceId: string
    successUrl: string
    cancelUrl: string
    metadata?: Record<string, string>
  }) {
    return stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata,
      subscription_data: {
        metadata,
      },
    })
  }

  /**
   * Create a checkout session for institution (multiple seats)
   */
  static async createInstitutionCheckout({
    customerId,
    priceId,
    quantity,
    successUrl,
    cancelUrl,
    metadata,
  }: {
    customerId: string
    priceId: string
    quantity: number
    successUrl: string
    cancelUrl: string
    metadata?: Record<string, string>
  }) {
    return stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity,
        },
      ],
      mode: "subscription",
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        ...metadata,
        type: "institution",
        seats: quantity.toString(),
      },
      subscription_data: {
        metadata: {
          ...metadata,
          type: "institution",
          seats: quantity.toString(),
        },
      },
    })
  }

  /**
   * Create a customer portal session
   */
  static async createPortalSession(customerId: string, returnUrl: string) {
    return stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl,
    })
  }

  /**
   * Get subscription details
   */
  static async getSubscription(subscriptionId: string) {
    return stripe.subscriptions.retrieve(subscriptionId)
  }

  /**
   * Cancel subscription
   */
  static async cancelSubscription(subscriptionId: string, immediately = false) {
    if (immediately) {
      return stripe.subscriptions.cancel(subscriptionId)
    }
    return stripe.subscriptions.update(subscriptionId, {
      cancel_at_period_end: true,
    })
  }

  /**
   * Update subscription seats (for institutions)
   */
  static async updateSubscriptionSeats(subscriptionId: string, quantity: number) {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId)
    const itemId = subscription.items.data[0].id

    return stripe.subscriptions.update(subscriptionId, {
      items: [
        {
          id: itemId,
          quantity,
        },
      ],
    })
  }

  /**
   * Construct webhook event
   */
  static constructWebhookEvent(payload: Buffer, signature: string) {
    return stripe.webhooks.constructEvent(
      payload,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  }
}
