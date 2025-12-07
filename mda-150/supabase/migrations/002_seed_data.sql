-- MDA-150 Seed Data
-- Pilot Learning Path: "Análisis de Datos con IA"

-- Insert pilot learning path
INSERT INTO learning_paths (id, title, description, slug, estimated_hours, difficulty_level, category, tags, is_published, metadata) VALUES
(
    '550e8400-e29b-41d4-a716-446655440001',
    'Análisis de Datos con IA',
    'Domina el análisis de datos potenciado con inteligencia artificial. Aprende a extraer insights valiosos, crear visualizaciones impactantes y construir modelos predictivos usando las herramientas más avanzadas del mercado.',
    'analisis-datos-ia',
    150,
    2,
    'Data Science',
    ARRAY['python', 'machine-learning', 'data-analysis', 'ai', 'visualization'],
    true,
    '{
        "targetAudience": "Profesionales que buscan incorporar IA en su análisis de datos",
        "prerequisites": ["Conocimientos básicos de programación", "Familiaridad con hojas de cálculo"],
        "outcomes": ["Análisis exploratorio de datos", "Visualización avanzada", "Machine Learning básico", "Automatización con IA"],
        "certification": true
    }'::jsonb
),
(
    '550e8400-e29b-41d4-a716-446655440002',
    'Desarrollo Web Full Stack con IA',
    'Aprende a crear aplicaciones web modernas integrando capacidades de IA generativa. Desde el frontend hasta el backend, dominando React, Node.js y APIs de IA.',
    'desarrollo-web-fullstack-ia',
    180,
    3,
    'Web Development',
    ARRAY['react', 'nodejs', 'typescript', 'ai-integration', 'fullstack'],
    true,
    '{
        "targetAudience": "Desarrolladores que quieren integrar IA en sus aplicaciones",
        "prerequisites": ["HTML/CSS básico", "JavaScript fundamental"],
        "outcomes": ["Aplicaciones React modernas", "APIs con Node.js", "Integración de LLMs", "Despliegue en la nube"],
        "certification": true
    }'::jsonb
),
(
    '550e8400-e29b-41d4-a716-446655440003',
    'Product Management con IA',
    'Transforma tu carrera en product management dominando las herramientas de IA para investigación, análisis y toma de decisiones basada en datos.',
    'product-management-ia',
    120,
    2,
    'Business',
    ARRAY['product-management', 'ai-tools', 'analytics', 'strategy', 'agile'],
    true,
    '{
        "targetAudience": "Product managers y aspirantes a PM",
        "prerequisites": ["Experiencia laboral básica", "Interés en tecnología"],
        "outcomes": ["Roadmaps basados en datos", "Priorización con IA", "Análisis de usuarios", "Métricas de producto"],
        "certification": true
    }'::jsonb
);

-- Insert skills for "Análisis de Datos con IA" learning path
-- Level 1: Foundations
INSERT INTO skills (id, learning_path_id, title, description, order_index, estimated_hours, difficulty_level, prerequisites, learning_objectives, position_x, position_y) VALUES
(
    '660e8400-e29b-41d4-a716-446655440001',
    '550e8400-e29b-41d4-a716-446655440001',
    'Fundamentos de Python para Datos',
    'Aprende los conceptos esenciales de Python orientados al análisis de datos: variables, estructuras de datos, funciones y bibliotecas clave.',
    1,
    15,
    1,
    '{}',
    ARRAY['Escribir código Python básico', 'Usar listas, diccionarios y sets', 'Crear funciones reutilizables', 'Importar y usar bibliotecas'],
    100,
    100
),
(
    '660e8400-e29b-41d4-a716-446655440002',
    '550e8400-e29b-41d4-a716-446655440001',
    'Introducción a Pandas',
    'Domina Pandas, la biblioteca esencial para manipulación y análisis de datos tabulares en Python.',
    2,
    12,
    1,
    ARRAY['660e8400-e29b-41d4-a716-446655440001']::uuid[],
    ARRAY['Crear y manipular DataFrames', 'Filtrar y seleccionar datos', 'Realizar operaciones de agrupación', 'Manejar datos faltantes'],
    250,
    100
),
(
    '660e8400-e29b-41d4-a716-446655440003',
    '550e8400-e29b-41d4-a716-446655440001',
    'Visualización con Matplotlib y Seaborn',
    'Crea visualizaciones impactantes para comunicar insights de datos de manera efectiva.',
    3,
    10,
    1,
    ARRAY['660e8400-e29b-41d4-a716-446655440002']::uuid[],
    ARRAY['Crear gráficos básicos', 'Personalizar visualizaciones', 'Usar Seaborn para análisis estadístico', 'Exportar gráficos de alta calidad'],
    400,
    100
);

-- Level 2: Intermediate
INSERT INTO skills (id, learning_path_id, title, description, order_index, estimated_hours, difficulty_level, prerequisites, learning_objectives, position_x, position_y) VALUES
(
    '660e8400-e29b-41d4-a716-446655440004',
    '550e8400-e29b-41d4-a716-446655440001',
    'Análisis Exploratorio de Datos (EDA)',
    'Técnicas sistemáticas para explorar y entender conjuntos de datos antes de modelar.',
    4,
    15,
    2,
    ARRAY['660e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440003']::uuid[],
    ARRAY['Identificar patrones y anomalías', 'Analizar distribuciones', 'Detectar correlaciones', 'Generar hipótesis a partir de datos'],
    325,
    250
),
(
    '660e8400-e29b-41d4-a716-446655440005',
    '550e8400-e29b-41d4-a716-446655440001',
    'Estadística para Data Science',
    'Fundamentos estadísticos esenciales para interpretar datos y validar conclusiones.',
    5,
    12,
    2,
    ARRAY['660e8400-e29b-41d4-a716-446655440004']::uuid[],
    ARRAY['Calcular medidas descriptivas', 'Realizar pruebas de hipótesis', 'Entender intervalos de confianza', 'Aplicar análisis de regresión'],
    175,
    250
),
(
    '660e8400-e29b-41d4-a716-446655440006',
    '550e8400-e29b-41d4-a716-446655440001',
    'SQL para Análisis de Datos',
    'Domina SQL para extraer y transformar datos desde bases de datos relacionales.',
    6,
    10,
    2,
    ARRAY['660e8400-e29b-41d4-a716-446655440001']::uuid[],
    ARRAY['Escribir consultas SELECT complejas', 'Usar JOINs efectivamente', 'Agregar y agrupar datos', 'Optimizar consultas'],
    475,
    250
);

-- Level 3: Advanced
INSERT INTO skills (id, learning_path_id, title, description, order_index, estimated_hours, difficulty_level, prerequisites, learning_objectives, position_x, position_y) VALUES
(
    '660e8400-e29b-41d4-a716-446655440007',
    '550e8400-e29b-41d4-a716-446655440001',
    'Machine Learning Fundamentals',
    'Introducción a los conceptos y algoritmos clave de machine learning supervisado y no supervisado.',
    7,
    20,
    3,
    ARRAY['660e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440005']::uuid[],
    ARRAY['Entender tipos de aprendizaje', 'Implementar algoritmos básicos', 'Evaluar modelos', 'Evitar overfitting'],
    250,
    400
),
(
    '660e8400-e29b-41d4-a716-446655440008',
    '550e8400-e29b-41d4-a716-446655440001',
    'Feature Engineering con IA',
    'Técnicas avanzadas para crear y seleccionar características usando herramientas de IA.',
    8,
    12,
    3,
    ARRAY['660e8400-e29b-41d4-a716-446655440007']::uuid[],
    ARRAY['Crear features derivadas', 'Usar embeddings', 'Selección automática de features', 'Reducción de dimensionalidad'],
    400,
    400
),
(
    '660e8400-e29b-41d4-a716-446655440009',
    '550e8400-e29b-41d4-a716-446655440001',
    'Análisis de Texto con LLMs',
    'Aprovecha los modelos de lenguaje para extraer insights de datos textuales.',
    9,
    15,
    3,
    ARRAY['660e8400-e29b-41d4-a716-446655440007']::uuid[],
    ARRAY['Procesar texto con NLP', 'Usar APIs de LLMs', 'Clasificar y resumir textos', 'Extraer entidades y sentimientos'],
    100,
    400
);

-- Level 4: Expert
INSERT INTO skills (id, learning_path_id, title, description, order_index, estimated_hours, difficulty_level, prerequisites, learning_objectives, position_x, position_y) VALUES
(
    '660e8400-e29b-41d4-a716-446655440010',
    '550e8400-e29b-41d4-a716-446655440001',
    'Pipelines de Datos Automatizados',
    'Construye pipelines ETL robustos para automatizar el procesamiento de datos.',
    10,
    15,
    4,
    ARRAY['660e8400-e29b-41d4-a716-446655440006', '660e8400-e29b-41d4-a716-446655440008']::uuid[],
    ARRAY['Diseñar pipelines ETL', 'Automatizar tareas recurrentes', 'Monitorear calidad de datos', 'Escalar procesamiento'],
    325,
    550
),
(
    '660e8400-e29b-41d4-a716-446655440011',
    '550e8400-e29b-41d4-a716-446655440001',
    'Dashboards Interactivos',
    'Crea dashboards dinámicos para comunicar resultados a stakeholders.',
    11,
    10,
    3,
    ARRAY['660e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440004']::uuid[],
    ARRAY['Usar Plotly y Dash', 'Diseñar UX para datos', 'Crear filtros interactivos', 'Desplegar dashboards'],
    175,
    550
),
(
    '660e8400-e29b-41d4-a716-446655440012',
    '550e8400-e29b-41d4-a716-446655440001',
    'Proyecto Capstone: Análisis End-to-End',
    'Aplica todo lo aprendido en un proyecto real de análisis de datos con IA.',
    12,
    24,
    4,
    ARRAY['660e8400-e29b-41d4-a716-446655440010', '660e8400-e29b-41d4-a716-446655440011', '660e8400-e29b-41d4-a716-446655440009']::uuid[],
    ARRAY['Definir problema de negocio', 'Recolectar y limpiar datos', 'Construir modelo predictivo', 'Presentar resultados'],
    250,
    700
);

-- Insert sample exercises for first skill
INSERT INTO exercises (id, skill_id, type, title, description, content, difficulty_level, estimated_minutes, points, order_index) VALUES
(
    '770e8400-e29b-41d4-a716-446655440001',
    '660e8400-e29b-41d4-a716-446655440001',
    'multiple_choice',
    'Variables y Tipos de Datos',
    'Identifica los tipos de datos correctos en Python.',
    '{
        "question": "¿Cuál es el tipo de dato de la variable x = 3.14?",
        "options": [
            {"id": "a", "text": "int"},
            {"id": "b", "text": "float"},
            {"id": "c", "text": "str"},
            {"id": "d", "text": "bool"}
        ],
        "correctAnswer": "b",
        "explanation": "3.14 es un número decimal, por lo tanto es de tipo float en Python."
    }'::jsonb,
    1,
    5,
    10,
    1
),
(
    '770e8400-e29b-41d4-a716-446655440002',
    '660e8400-e29b-41d4-a716-446655440001',
    'coding',
    'Tu Primera Lista',
    'Crea una lista con los números del 1 al 5 y calcula su suma.',
    '{
        "instructions": "Crea una lista llamada `numeros` con los valores 1, 2, 3, 4, 5 y usa la función sum() para calcular la suma.",
        "starterCode": "# Crea tu lista aquí\nnumeros = \n\n# Calcula la suma\nsuma = ",
        "solution": "numeros = [1, 2, 3, 4, 5]\nsuma = sum(numeros)",
        "testCases": [
            {"input": "numeros", "expected": "[1, 2, 3, 4, 5]"},
            {"input": "suma", "expected": "15"}
        ],
        "hints": ["Una lista se crea con corchetes []", "La función sum() suma todos los elementos de una lista"]
    }'::jsonb,
    1,
    10,
    20,
    2
),
(
    '770e8400-e29b-41d4-a716-446655440003',
    '660e8400-e29b-41d4-a716-446655440001',
    'coding',
    'Funciones Básicas',
    'Crea una función que calcule el área de un círculo.',
    '{
        "instructions": "Define una función llamada `area_circulo` que reciba el radio como parámetro y retorne el área (π * r²). Usa 3.14159 como valor de π.",
        "starterCode": "def area_circulo(radio):\n    # Tu código aquí\n    pass",
        "solution": "def area_circulo(radio):\n    pi = 3.14159\n    return pi * radio ** 2",
        "testCases": [
            {"input": "area_circulo(1)", "expected": "3.14159"},
            {"input": "area_circulo(2)", "expected": "12.56636"},
            {"input": "area_circulo(5)", "expected": "78.53975"}
        ],
        "hints": ["Recuerda usar ** para potencias", "El área de un círculo es π multiplicado por el radio al cuadrado"]
    }'::jsonb,
    1,
    15,
    25,
    3
),
(
    '770e8400-e29b-41d4-a716-446655440004',
    '660e8400-e29b-41d4-a716-446655440001',
    'case_study',
    'Análisis de Ventas Básico',
    'Usa Python para analizar un pequeño conjunto de datos de ventas.',
    '{
        "scenario": "Eres analista de datos en una tienda online. Tienes los siguientes datos de ventas del último mes:",
        "data": {
            "productos": ["Laptop", "Mouse", "Teclado", "Monitor", "Auriculares"],
            "ventas": [15, 45, 30, 20, 60],
            "precios": [800, 25, 50, 300, 75]
        },
        "tasks": [
            "Calcula el total de unidades vendidas",
            "Encuentra el producto más vendido",
            "Calcula los ingresos totales (ventas * precio para cada producto)"
        ],
        "rubric": [
            {"criterion": "Cálculo correcto de unidades", "points": 10},
            {"criterion": "Identificación del producto más vendido", "points": 10},
            {"criterion": "Cálculo correcto de ingresos", "points": 15},
            {"criterion": "Código limpio y comentado", "points": 5}
        ]
    }'::jsonb,
    2,
    25,
    40,
    4
);

-- Insert sample exercises for Pandas skill
INSERT INTO exercises (id, skill_id, type, title, description, content, difficulty_level, estimated_minutes, points, order_index) VALUES
(
    '770e8400-e29b-41d4-a716-446655440005',
    '660e8400-e29b-41d4-a716-446655440002',
    'coding',
    'Crear un DataFrame',
    'Aprende a crear DataFrames desde diccionarios.',
    '{
        "instructions": "Crea un DataFrame llamado `df` con las columnas \"nombre\", \"edad\" y \"ciudad\" usando los datos proporcionados.",
        "starterCode": "import pandas as pd\n\n# Datos\nnombres = [\"Ana\", \"Luis\", \"María\"]\nedades = [25, 30, 28]\nciudades = [\"Madrid\", \"Barcelona\", \"Valencia\"]\n\n# Crea el DataFrame\ndf = ",
        "solution": "import pandas as pd\n\nnombres = [\"Ana\", \"Luis\", \"María\"]\nedades = [25, 30, 28]\nciudades = [\"Madrid\", \"Barcelona\", \"Valencia\"]\n\ndf = pd.DataFrame({\n    \"nombre\": nombres,\n    \"edad\": edades,\n    \"ciudad\": ciudades\n})",
        "testCases": [
            {"input": "len(df)", "expected": "3"},
            {"input": "list(df.columns)", "expected": "[\"nombre\", \"edad\", \"ciudad\"]"}
        ],
        "hints": ["Un DataFrame se puede crear desde un diccionario", "Las claves del diccionario serán los nombres de las columnas"]
    }'::jsonb,
    1,
    10,
    15,
    1
),
(
    '770e8400-e29b-41d4-a716-446655440006',
    '660e8400-e29b-41d4-a716-446655440002',
    'coding',
    'Filtrado de Datos',
    'Aprende a filtrar filas de un DataFrame.',
    '{
        "instructions": "Dado el DataFrame `ventas`, filtra solo las filas donde el monto sea mayor a 100.",
        "starterCode": "import pandas as pd\n\nventas = pd.DataFrame({\n    \"producto\": [\"A\", \"B\", \"C\", \"D\", \"E\"],\n    \"monto\": [50, 150, 80, 200, 120]\n})\n\n# Filtra ventas mayores a 100\nventas_altas = ",
        "solution": "import pandas as pd\n\nventas = pd.DataFrame({\n    \"producto\": [\"A\", \"B\", \"C\", \"D\", \"E\"],\n    \"monto\": [50, 150, 80, 200, 120]\n})\n\nventas_altas = ventas[ventas[\"monto\"] > 100]",
        "testCases": [
            {"input": "len(ventas_altas)", "expected": "3"},
            {"input": "list(ventas_altas[\"producto\"])", "expected": "[\"B\", \"D\", \"E\"]"}
        ],
        "hints": ["Usa una condición booleana dentro de los corchetes", "df[df[\"columna\"] > valor] filtra las filas"]
    }'::jsonb,
    1,
    15,
    20,
    2
);

-- Insert assessment questions template
INSERT INTO exercises (id, skill_id, type, title, description, content, difficulty_level, estimated_minutes, points, is_generated, order_index) VALUES
(
    '770e8400-e29b-41d4-a716-446655440100',
    '660e8400-e29b-41d4-a716-446655440001',
    'multiple_choice',
    '[Assessment] Evaluación de Estilo Cognitivo',
    'Pregunta del assessment de diagnóstico cognitivo.',
    '{
        "category": "cognitive_assessment",
        "questions": [
            {
                "id": "cog_1",
                "text": "Cuando aprendes algo nuevo, prefieres:",
                "options": [
                    {"id": "v", "text": "Ver diagramas y gráficos", "style": "visual"},
                    {"id": "a", "text": "Escuchar explicaciones", "style": "auditory"},
                    {"id": "k", "text": "Practicar directamente", "style": "kinesthetic"},
                    {"id": "r", "text": "Leer documentación detallada", "style": "reading_writing"}
                ]
            },
            {
                "id": "cog_2",
                "text": "Para recordar información importante:",
                "options": [
                    {"id": "v", "text": "Creo mapas mentales visuales", "style": "visual"},
                    {"id": "a", "text": "Me lo repito en voz alta", "style": "auditory"},
                    {"id": "k", "text": "Escribo notas mientras camino", "style": "kinesthetic"},
                    {"id": "r", "text": "Hago resúmenes escritos", "style": "reading_writing"}
                ]
            },
            {
                "id": "cog_3",
                "text": "En una reunión de trabajo, tiendo a:",
                "options": [
                    {"id": "v", "text": "Dibujar ideas en la pizarra", "style": "visual"},
                    {"id": "a", "text": "Participar activamente en la discusión", "style": "auditory"},
                    {"id": "k", "text": "Tomar notas y moverme", "style": "kinesthetic"},
                    {"id": "r", "text": "Tomar notas detalladas", "style": "reading_writing"}
                ]
            },
            {
                "id": "cog_4",
                "text": "Al resolver un problema complejo:",
                "options": [
                    {"id": "v", "text": "Dibujo el problema", "style": "visual"},
                    {"id": "a", "text": "Lo discuto con alguien", "style": "auditory"},
                    {"id": "k", "text": "Experimento con soluciones", "style": "kinesthetic"},
                    {"id": "r", "text": "Investigo y leo sobre el tema", "style": "reading_writing"}
                ]
            },
            {
                "id": "cog_5",
                "text": "Tu ambiente de estudio ideal es:",
                "options": [
                    {"id": "v", "text": "Ordenado con posters y colores", "style": "visual"},
                    {"id": "a", "text": "Con música de fondo o silencio", "style": "auditory"},
                    {"id": "k", "text": "Con espacio para moverte", "style": "kinesthetic"},
                    {"id": "r", "text": "Con muchos libros y materiales", "style": "reading_writing"}
                ]
            }
        ]
    }'::jsonb,
    1,
    30,
    0,
    true,
    0
);
