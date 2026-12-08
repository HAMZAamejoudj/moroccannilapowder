import type { Locale } from '@/i18n/routing';

export type ProductCategory = 'raw' | 'fine';

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductTranslation {
  name: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  summary: string;
  description: string;
  imageAlt: string;
  origin: string;
  mesh: string;
  moqBulk: string;
  moqPrivateLabel: string;
  packaging: string;
  shelfLife: string;
  leadTime: string;
  docs: string;
  benefits: string[];
  applications: string[];
  formulationNotes: string;
  faqs: ProductFaq[];
  seoTitle: string;
  seoDescription: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  category: ProductCategory;
  image: string;
  inci: string;
  slugs: Record<Locale, string>;
  translations: Record<Locale, ProductTranslation>;
}

export const products: ProductItem[] = [
  {
    "id": "raw-saharan-nila",
    "sku": "MNP-RAW-01",
    "category": "raw",
    "image": "/images/catalog/raw-blue-nila-powder.webp",
    "inci": "",
    "slugs": {
      "en": "raw-saharan-blue-nila-powder",
      "fr": "poudre-nila-bleue-saharienne-brute",
      "ar": "raw-saharan-blue-nila-powder",
      "es": "polvo-nila-azul-saharaui-puro"
    },
    "translations": {
      "en": {
        "name": "Moroccan Blue Nila Powder",
        "shortTitle": "Blue Nila Powder",
        "badge": "The signature ingredient",
        "tagline": "A vivid blue powder for Moroccan-inspired beauty collections and professional sourcing.",
        "summary": "A vivid blue powder for Moroccan-inspired beauty collections and professional sourcing.",
        "description": "Our core product is blue Nila powder, pictured in its original raw form with compacted pieces. Buyers can discuss bulk supply or retail-ready packaging and request batch-specific identity and composition documents before selecting a cosmetic application.",
        "imageAlt": "Raw blue Nila powder and chunks inside a blue plastic bag",
        "origin": "Confirm with our team",
        "mesh": "Confirm with our team",
        "moqBulk": "Bulk on quotation",
        "moqPrivateLabel": "From 50 pieces",
        "packaging": "Packaged or bulk formats; sizes confirmed by quotation",
        "shelfLife": "Confirm with our team",
        "leadTime": "Confirm with our team",
        "docs": "COA, SDS and applicable documents: request availability",
        "benefits": [
          "Traditional Moroccan beauty ingredient; evaluate the actual material for the intended cosmetic use."
        ],
        "applications": [
          "For ingredient sourcing, sample evaluation and professionally assessed cosmetic formulations."
        ],
        "formulationNotes": "Use only the supplier’s verified technical instructions. The appropriate concentration, pH, compatibility and safety must be determined for the finished formulation.",
        "faqs": [
          {
            "question": "What formats can I order?",
            "answer": "Discuss bulk powder or packaged units with our team. Packaged orders start at 50 pieces; bulk quantities are quoted separately."
          }
        ],
        "seoTitle": "Moroccan Blue Nila Powder | Moroccan Nila Powder",
        "seoDescription": "A vivid blue powder for Moroccan-inspired beauty collections and professional sourcing. From 50 pieces."
      },
      "fr": {
        "name": "Poudre de Nila bleue du Maroc",
        "shortTitle": "Poudre de Nila bleue",
        "badge": "Notre produit signature",
        "tagline": "Une poudre bleue pour les collections de beauté d’inspiration marocaine et les achats professionnels.",
        "summary": "Une poudre bleue pour les collections de beauté d’inspiration marocaine et les achats professionnels.",
        "description": "Notre produit principal est la poudre de Nila bleue, présentée dans sa forme brute sur notre photographie originale, avec des fragments compacts. Les professionnels peuvent demander un conditionnement en vrac ou prêt à la vente et consulter les documents du lot avant de choisir un usage cosmétique.",
        "imageAlt": "Poudre bleue brute et morceaux de Nila dans un sachet bleu",
        "origin": "À confirmer auprès de notre équipe",
        "mesh": "À confirmer auprès de notre équipe",
        "moqBulk": "Vrac sur devis",
        "moqPrivateLabel": "À partir de 50 pièces",
        "packaging": "Formats conditionnés ou en vrac ; tailles confirmées par devis",
        "shelfLife": "À confirmer auprès de notre équipe",
        "leadTime": "À confirmer auprès de notre équipe",
        "docs": "COA, FDS et documents applicables : disponibilité sur demande",
        "benefits": [
          "Ingrédient des traditions de beauté marocaines ; son identité et son aptitude à l’usage cosmétique doivent être vérifiées."
        ],
        "applications": [
          "Approvisionnement professionnel, évaluation d’échantillons et formulation après validation technique."
        ],
        "formulationNotes": "Suivre uniquement les instructions techniques vérifiées du fournisseur. La concentration, le pH, la compatibilité et la sécurité doivent être évalués pour la formule finale.",
        "faqs": [
          {
            "question": "Quels formats puis-je commander ?",
            "answer": "Demandez un devis pour la poudre en vrac ou conditionnée. Les commandes conditionnées commencent à 50 pièces ; le vrac est chiffré séparément."
          }
        ],
        "seoTitle": "Poudre de Nila bleue du Maroc | Moroccan Nila Powder",
        "seoDescription": "Une poudre bleue pour les collections de beauté d’inspiration marocaine et les achats professionnels. À partir de 50 pièces."
      },
      "ar": {
        "name": "مسحوق النيلة الزرقاء المغربية",
        "shortTitle": "مسحوق النيلة الزرقاء",
        "badge": "منتجنا الأساسي",
        "tagline": "مسحوق أزرق لمجموعات الجمال المستوحاة من المغرب وللتوريد المهني.",
        "summary": "مسحوق أزرق لمجموعات الجمال المستوحاة من المغرب وللتوريد المهني.",
        "description": "منتجنا الأساسي هو مسحوق النيلة الزرقاء، الظاهر في صورتنا الأصلية على شكل مسحوق وقطع متماسكة. يمكن للمشترين طلب التوريد بالجملة أو العبوات الجاهزة وطلب وثائق الدفعة للتأكد من الهوية والتركيبة قبل اختيار الاستخدام التجميلي.",
        "imageAlt": "مسحوق النيلة الأزرق الخام وقطع منه داخل كيس أزرق",
        "origin": "يُؤكّد مع فريقنا عند الطلب",
        "mesh": "يُؤكّد مع فريقنا عند الطلب",
        "moqBulk": "السائب حسب عرض السعر",
        "moqPrivateLabel": "ابتداء من 50 قطعة",
        "packaging": "عبوات أو توريد سائب؛ الأحجام حسب عرض السعر",
        "shelfLife": "يُؤكّد مع فريقنا عند الطلب",
        "leadTime": "يُؤكّد مع فريقنا عند الطلب",
        "docs": "شهادة التحليل ونشرة السلامة والوثائق اللازمة: حسب التوفر",
        "benefits": [
          "مكوّن مرتبط بتقاليد الجمال المغربية؛ يجب التحقق من هويته وملاءمته للاستخدام التجميلي."
        ],
        "applications": [
          "للتوريد المهني وتقييم العينات وتطوير التركيبات بعد التحقق الفني."
        ],
        "formulationNotes": "اتبع التعليمات الفنية المعتمدة من المورد فقط. يجب تقييم التركيز ودرجة الحموضة والتوافق والسلامة في التركيبة النهائية.",
        "faqs": [
          {
            "question": "ما العبوات التي يمكن طلبها؟",
            "answer": "يمكن طلب عرض سعر للمسحوق السائب أو المعبأ. تبدأ الطلبات المعبأة من 50 قطعة، ويحدد سعر السائب بشكل منفصل."
          }
        ],
        "seoTitle": "مسحوق النيلة الزرقاء المغربية | Moroccan Nila Powder",
        "seoDescription": "مسحوق أزرق لمجموعات الجمال المستوحاة من المغرب وللتوريد المهني. ابتداء من 50 قطعة."
      },
      "es": {
        "name": "Polvo de nila azul marroquí",
        "shortTitle": "Polvo de nila azul",
        "badge": "Nuestro producto principal",
        "tagline": "Polvo azul para colecciones de belleza de inspiración marroquí y compras profesionales.",
        "summary": "Polvo azul para colecciones de belleza de inspiración marroquí y compras profesionales.",
        "description": "Nuestro producto principal es el polvo de nila azul, fotografiado en su forma original con fragmentos compactos. Los compradores pueden consultar opciones a granel o envasadas y solicitar documentos del lote antes de seleccionar una aplicación cosmética.",
        "imageAlt": "Polvo azul de nila y trozos en una bolsa azul",
        "origin": "Consultar con nuestro equipo",
        "mesh": "Consultar con nuestro equipo",
        "moqBulk": "Granel bajo cotización",
        "moqPrivateLabel": "Desde 50 unidades",
        "packaging": "Formatos envasados o a granel; tamaños según cotización",
        "shelfLife": "Consultar con nuestro equipo",
        "leadTime": "Consultar con nuestro equipo",
        "docs": "COA, FDS y documentos aplicables: consultar disponibilidad",
        "benefits": [
          "Ingrediente de la tradición de belleza marroquí; se debe verificar su identidad y aptitud cosmética."
        ],
        "applications": [
          "Abastecimiento profesional, evaluación de muestras y formulación tras validación técnica."
        ],
        "formulationNotes": "Utiliza únicamente las instrucciones técnicas verificadas del proveedor. La concentración, el pH, la compatibilidad y la seguridad deben evaluarse en la fórmula final.",
        "faqs": [
          {
            "question": "¿Qué formatos puedo pedir?",
            "answer": "Solicita una cotización a granel o envasada. Los pedidos envasados empiezan en 50 unidades; el granel se cotiza aparte."
          }
        ],
        "seoTitle": "Polvo de nila azul marroquí | Moroccan Nila Powder",
        "seoDescription": "Polvo azul para colecciones de belleza de inspiración marroquí y compras profesionales. Desde 50 unidades."
      }
    }
  },
  {
    "id": "nila-stone",
    "sku": "MNP-STN-07",
    "category": "raw",
    "image": "/images/original-nila/blue-nila-stone-cloth.webp",
    "inci": "",
    "slugs": {
      "en": "moroccan-blue-nila-stone",
      "fr": "pierre-nila-bleue-maroc",
      "ar": "moroccan-blue-nila-stone",
      "es": "piedra-nila-azul-marroqui"
    },
    "translations": {
      "en": {
        "name": "Moroccan Blue Nila Stone",
        "shortTitle": "Nila Stone",
        "badge": "Raw solid format",
        "tagline": "Blue Nila in its solid, irregular stone form, for professional sourcing and sample evaluation.",
        "summary": "Blue Nila in its solid, irregular stone form, for professional sourcing and sample evaluation.",
        "description": "The photograph supplied by our business shows blue Nila pieces on a white surface. This solid format offers an alternative to loose powder for buyers who want to evaluate the material before processing or packaging. Request the batch identity, composition and intended-use documentation before cosmetic use.",
        "imageAlt": "Authentic supplied photograph of blue Nila stone pieces on a white surface",
        "origin": "Confirm with our team",
        "mesh": "Confirm with our team",
        "moqBulk": "Bulk on quotation",
        "moqPrivateLabel": "From 50 pieces",
        "packaging": "Packaged or bulk formats; sizes confirmed by quotation",
        "shelfLife": "Confirm with our team",
        "leadTime": "Confirm with our team",
        "docs": "COA, SDS and applicable documents: request availability",
        "benefits": [
          "Blue Nila in its solid, irregular stone form, for professional sourcing and sample evaluation."
        ],
        "applications": [
          "Raw-material sourcing, sample review and professional processing assessment."
        ],
        "formulationNotes": "Do not apply the stone directly to skin or grind it for cosmetic use without verified instructions and a safety assessment.",
        "faqs": [
          {
            "question": "Can I order Nila in stone form?",
            "answer": "Packaged orders start at 50 pieces; individual piece sizes, bulk weight and documentation are confirmed by quotation."
          }
        ],
        "seoTitle": "Moroccan Blue Nila Stone | Moroccan Nila Powder",
        "seoDescription": "Blue Nila in its solid, irregular stone form, for professional sourcing and sample evaluation."
      },
      "fr": {
        "name": "Pierre de Nila bleue du Maroc",
        "shortTitle": "Pierre de Nila",
        "badge": "Format brut solide",
        "tagline": "Nila bleue sous forme de pierres irrégulières, pour le sourcing professionnel et l’évaluation d’échantillons.",
        "summary": "Nila bleue sous forme de pierres irrégulières, pour le sourcing professionnel et l’évaluation d’échantillons.",
        "description": "Notre photographie montre des morceaux de Nila bleue sur un fond blanc. Ce format solide constitue une alternative à la poudre pour les acheteurs souhaitant évaluer la matière avant transformation ou conditionnement. Demandez l’identité, la composition du lot et les documents d’usage prévu avant toute application cosmétique.",
        "imageAlt": "Photographie fournie de pierres de Nila bleue sur fond blanc",
        "origin": "À confirmer auprès de notre équipe",
        "mesh": "À confirmer auprès de notre équipe",
        "moqBulk": "Vrac sur devis",
        "moqPrivateLabel": "À partir de 50 pièces",
        "packaging": "Formats conditionnés ou en vrac ; tailles confirmées par devis",
        "shelfLife": "À confirmer auprès de notre équipe",
        "leadTime": "À confirmer auprès de notre équipe",
        "docs": "COA, FDS et documents applicables : disponibilité sur demande",
        "benefits": [
          "Nila bleue sous forme de pierres irrégulières, pour le sourcing professionnel et l’évaluation d’échantillons."
        ],
        "applications": [
          "Sourcing de matière première, examen d’échantillons et évaluation de la transformation professionnelle."
        ],
        "formulationNotes": "Ne pas appliquer directement sur la peau ni broyer pour un usage cosmétique sans instructions vérifiées et évaluation de sécurité.",
        "faqs": [
          {
            "question": "Puis-je commander la Nila sous forme de pierres ?",
            "answer": "Dès 50 pièces conditionnées ; dimensions, poids en vrac et documents confirmés par devis."
          }
        ],
        "seoTitle": "Pierre de Nila bleue du Maroc | Moroccan Nila Powder",
        "seoDescription": "Nila bleue sous forme de pierres irrégulières, pour le sourcing professionnel et l’évaluation d’échantillons."
      },
      "ar": {
        "name": "حجر النيلة الزرقاء المغربية",
        "shortTitle": "حجر النيلة",
        "badge": "شكل خام صلب",
        "tagline": "النيلة الزرقاء على شكل قطع حجرية غير منتظمة للتوريد المهني وتقييم العينات.",
        "summary": "النيلة الزرقاء على شكل قطع حجرية غير منتظمة للتوريد المهني وتقييم العينات.",
        "description": "تُظهر الصورة التي قدمتها الشركة قطع النيلة الزرقاء على خلفية بيضاء. يوفر هذا الشكل الصلب بديلاً للمسحوق للمشترين الراغبين في تقييم المادة قبل معالجتها أو تعبئتها. اطلب وثائق هوية الدفعة وتركيبتها واستخدامها المقصود قبل الاستخدام التجميلي.",
        "imageAlt": "صورة مقدمة لقطع حجر النيلة الزرقاء على خلفية بيضاء",
        "origin": "يُؤكّد مع فريقنا عند الطلب",
        "mesh": "يُؤكّد مع فريقنا عند الطلب",
        "moqBulk": "السائب حسب عرض السعر",
        "moqPrivateLabel": "ابتداء من 50 قطعة",
        "packaging": "عبوات أو توريد سائب؛ الأحجام حسب عرض السعر",
        "shelfLife": "يُؤكّد مع فريقنا عند الطلب",
        "leadTime": "يُؤكّد مع فريقنا عند الطلب",
        "docs": "شهادة التحليل ونشرة السلامة والوثائق اللازمة: حسب التوفر",
        "benefits": [
          "النيلة الزرقاء على شكل قطع حجرية غير منتظمة للتوريد المهني وتقييم العينات."
        ],
        "applications": [
          "توريد المواد الخام وفحص العينات وتقييم المعالجة المهنية."
        ],
        "formulationNotes": "لا تستخدم الحجر مباشرة على الجلد ولا تطحنه للاستخدام التجميلي دون تعليمات مؤكدة وتقييم السلامة.",
        "faqs": [
          {
            "question": "هل يمكن طلب النيلة على شكل حجر؟",
            "answer": "الطلبات المعبأة من 50 قطعة؛ الأحجام والوزن السائب والوثائق حسب عرض السعر."
          }
        ],
        "seoTitle": "حجر النيلة الزرقاء المغربية | Moroccan Nila Powder",
        "seoDescription": "النيلة الزرقاء على شكل قطع حجرية غير منتظمة للتوريد المهني وتقييم العينات."
      },
      "es": {
        "name": "Piedra de nila azul marroquí",
        "shortTitle": "Piedra de nila",
        "badge": "Formato sólido en bruto",
        "tagline": "Nila azul en piezas sólidas irregulares para abastecimiento profesional y evaluación de muestras.",
        "summary": "Nila azul en piezas sólidas irregulares para abastecimiento profesional y evaluación de muestras.",
        "description": "La fotografía proporcionada por nuestra empresa muestra piezas de nila azul sobre una superficie blanca. Este formato sólido es una alternativa al polvo para compradores que desean evaluar el material antes de procesarlo o envasarlo. Solicita la identidad, composición y documentación del lote antes de cualquier uso cosmético.",
        "imageAlt": "Fotografía proporcionada de piedras de nila azul sobre fondo blanco",
        "origin": "Consultar con nuestro equipo",
        "mesh": "Consultar con nuestro equipo",
        "moqBulk": "Granel bajo cotización",
        "moqPrivateLabel": "Desde 50 unidades",
        "packaging": "Formatos envasados o a granel; tamaños según cotización",
        "shelfLife": "Consultar con nuestro equipo",
        "leadTime": "Consultar con nuestro equipo",
        "docs": "COA, FDS y documentos aplicables: consultar disponibilidad",
        "benefits": [
          "Nila azul en piezas sólidas irregulares para abastecimiento profesional y evaluación de muestras."
        ],
        "applications": [
          "Abastecimiento de materias primas, revisión de muestras y evaluación del procesamiento profesional."
        ],
        "formulationNotes": "No aplicar directamente sobre la piel ni triturar para uso cosmético sin instrucciones verificadas y evaluación de seguridad.",
        "faqs": [
          {
            "question": "¿Puedo pedir nila en piedra?",
            "answer": "Pedidos envasados desde 50 unidades; tamaños, peso a granel y documentación según cotización."
          }
        ],
        "seoTitle": "Piedra de nila azul marroquí | Moroccan Nila Powder",
        "seoDescription": "Nila azul en piezas sólidas irregulares para abastecimiento profesional y evaluación de muestras."
      }
    }
  },
  {
    "id": "fine-nila-powder",
    "sku": "MNP-FIN-08",
    "category": "fine",
    "image": "/images/catalog/nila-fine-reference.webp",
    "inci": "",
    "slugs": {
      "en": "fine-blue-nila-powder",
      "fr": "poudre-fine-nila-bleue",
      "ar": "fine-blue-nila-powder",
      "es": "polvo-fino-nila-azul"
    },
    "translations": {
      "en": {
        "name": "Fine Blue Nila Powder",
        "shortTitle": "Fine Nila Powder",
        "badge": "Fine format · on request",
        "tagline": "Ask about a finer blue Nila powder format for professional cosmetic projects.",
        "summary": "Ask about a finer blue Nila powder format for professional cosmetic projects.",
        "description": "This requested format is intended for buyers seeking a finer powder. Actual availability, particle-size distribution and composition must be confirmed with a representative sample and batch documentation. No mesh grade is claimed. The photograph is a close-up of our raw material, not a verified fine-grade sample.",
        "imageAlt": "Close-up of raw blue Nila powder, reference image only",
        "origin": "Confirm with our team",
        "mesh": "Confirm with our team",
        "moqBulk": "Bulk on quotation",
        "moqPrivateLabel": "From 50 pieces",
        "packaging": "Packaged or bulk formats; sizes confirmed by quotation",
        "shelfLife": "Confirm with our team",
        "leadTime": "Confirm with our team",
        "docs": "COA, SDS and applicable documents: request availability",
        "benefits": [
          "Ask about a finer blue Nila powder format for professional cosmetic projects."
        ],
        "applications": [
          "Discuss particle-size requirements for professional formulation and packaging projects."
        ],
        "formulationNotes": "Confirm particle-size data, dust-handling instructions and suitability before use. No specific mesh, dosage or efficacy is guaranteed.",
        "faqs": [
          {
            "question": "Is a fine powder grade available?",
            "answer": "Ask for availability, a representative sample and particle-size documentation. Packaged orders start at 50 pieces if the format is confirmed."
          }
        ],
        "seoTitle": "Fine Blue Nila Powder | Moroccan Nila Powder",
        "seoDescription": "Ask about a finer blue Nila powder format for professional cosmetic projects."
      },
      "fr": {
        "name": "Poudre fine de Nila bleue",
        "shortTitle": "Nila en poudre fine",
        "badge": "Format fin · sur demande",
        "tagline": "Renseignez-vous sur un format de poudre de Nila plus fine pour vos projets cosmétiques professionnels.",
        "summary": "Renseignez-vous sur un format de poudre de Nila plus fine pour vos projets cosmétiques professionnels.",
        "description": "Ce format sur demande s’adresse aux acheteurs recherchant une poudre plus fine. La disponibilité, la granulométrie et la composition doivent être confirmées par un échantillon représentatif et les documents du lot. Aucun grade mesh n’est revendiqué. La photo est un gros plan de notre matière brute, non un échantillon de grade fin vérifié.",
        "imageAlt": "Gros plan de poudre de Nila brute, image de référence uniquement",
        "origin": "À confirmer auprès de notre équipe",
        "mesh": "À confirmer auprès de notre équipe",
        "moqBulk": "Vrac sur devis",
        "moqPrivateLabel": "À partir de 50 pièces",
        "packaging": "Formats conditionnés ou en vrac ; tailles confirmées par devis",
        "shelfLife": "À confirmer auprès de notre équipe",
        "leadTime": "À confirmer auprès de notre équipe",
        "docs": "COA, FDS et documents applicables : disponibilité sur demande",
        "benefits": [
          "Renseignez-vous sur un format de poudre de Nila plus fine pour vos projets cosmétiques professionnels."
        ],
        "applications": [
          "Étudier les besoins de granulométrie pour les projets de formulation et de conditionnement."
        ],
        "formulationNotes": "Confirmer les données granulométriques, les précautions liées aux poussières et l’aptitude à l’usage. Aucun mesh, dosage ou effet spécifique n’est garanti.",
        "faqs": [
          {
            "question": "Une poudre fine est-elle disponible ?",
            "answer": "Demandez la disponibilité, un échantillon représentatif et les données granulométriques. Dès 50 pièces conditionnées si le format est confirmé."
          }
        ],
        "seoTitle": "Poudre fine de Nila bleue | Moroccan Nila Powder",
        "seoDescription": "Renseignez-vous sur un format de poudre de Nila plus fine pour vos projets cosmétiques professionnels."
      },
      "ar": {
        "name": "مسحوق النيلة الزرقاء الناعم",
        "shortTitle": "مسحوق النيلة الناعم",
        "badge": "شكل ناعم · حسب الطلب",
        "tagline": "استفسر عن شكل مسحوق نيلة أكثر نعومة للمشاريع التجميلية المهنية.",
        "summary": "استفسر عن شكل مسحوق نيلة أكثر نعومة للمشاريع التجميلية المهنية.",
        "description": "هذا الشكل حسب الطلب مخصص للمشترين الباحثين عن مسحوق أدق. يجب تأكيد التوفر وتوزيع حجم الجسيمات والتركيبة بعينة ممثلة ووثائق الدفعة. لا ندعي درجة غربلة محددة. الصورة لقطة مقربة للمادة الخام وليست عينة مؤكدة للمسحوق الناعم.",
        "imageAlt": "لقطة مقربة لمسحوق النيلة الخام، صورة مرجعية فقط",
        "origin": "يُؤكّد مع فريقنا عند الطلب",
        "mesh": "يُؤكّد مع فريقنا عند الطلب",
        "moqBulk": "السائب حسب عرض السعر",
        "moqPrivateLabel": "ابتداء من 50 قطعة",
        "packaging": "عبوات أو توريد سائب؛ الأحجام حسب عرض السعر",
        "shelfLife": "يُؤكّد مع فريقنا عند الطلب",
        "leadTime": "يُؤكّد مع فريقنا عند الطلب",
        "docs": "شهادة التحليل ونشرة السلامة والوثائق اللازمة: حسب التوفر",
        "benefits": [
          "استفسر عن شكل مسحوق نيلة أكثر نعومة للمشاريع التجميلية المهنية."
        ],
        "applications": [
          "مناقشة متطلبات حجم الجسيمات لمشاريع التركيب والتعبئة المهنية."
        ],
        "formulationNotes": "تحقق من حجم الجسيمات وتعليمات التعامل مع الغبار ومدى ملاءمة الاستخدام. لا توجد درجة غربلة أو جرعة أو فعالية مضمونة.",
        "faqs": [
          {
            "question": "هل يتوفر مسحوق نيلة ناعم؟",
            "answer": "استفسر عن التوفر واطلب عينة ممثلة ووثائق حجم الجسيمات. من 50 قطعة معبأة عند تأكيد الشكل."
          }
        ],
        "seoTitle": "مسحوق النيلة الزرقاء الناعم | Moroccan Nila Powder",
        "seoDescription": "استفسر عن شكل مسحوق نيلة أكثر نعومة للمشاريع التجميلية المهنية."
      },
      "es": {
        "name": "Polvo fino de nila azul",
        "shortTitle": "Nila en polvo fino",
        "badge": "Formato fino · bajo consulta",
        "tagline": "Consulta un formato de polvo de nila más fino para proyectos cosméticos profesionales.",
        "summary": "Consulta un formato de polvo de nila más fino para proyectos cosméticos profesionales.",
        "description": "Este formato bajo consulta se dirige a compradores que buscan un polvo más fino. La disponibilidad, distribución granulométrica y composición deben confirmarse con una muestra representativa y documentación del lote. No se afirma un grado mesh. La foto es un detalle de nuestra materia prima, no una muestra de grado fino verificado.",
        "imageAlt": "Detalle del polvo de nila en bruto, imagen de referencia únicamente",
        "origin": "Consultar con nuestro equipo",
        "mesh": "Consultar con nuestro equipo",
        "moqBulk": "Granel bajo cotización",
        "moqPrivateLabel": "Desde 50 unidades",
        "packaging": "Formatos envasados o a granel; tamaños según cotización",
        "shelfLife": "Consultar con nuestro equipo",
        "leadTime": "Consultar con nuestro equipo",
        "docs": "COA, FDS y documentos aplicables: consultar disponibilidad",
        "benefits": [
          "Consulta un formato de polvo de nila más fino para proyectos cosméticos profesionales."
        ],
        "applications": [
          "Consultar requisitos de tamaño de partículas para proyectos profesionales de formulación y envasado."
        ],
        "formulationNotes": "Confirma la granulometría, las precauciones frente al polvo y la idoneidad antes de usarlo. No se garantiza un mesh, dosis o eficacia específicos.",
        "faqs": [
          {
            "question": "¿Está disponible un polvo fino?",
            "answer": "Consulta disponibilidad, muestra representativa y documentación granulométrica. Desde 50 unidades envasadas si se confirma el formato."
          }
        ],
        "seoTitle": "Polvo fino de nila azul | Moroccan Nila Powder",
        "seoDescription": "Consulta un formato de polvo de nila más fino para proyectos cosméticos profesionales."
      }
    }
  }
];

const retiredSlugs = new Set(["base-mascarilla-iluminadora-nila-azul-ghassoul", "base-masque-eclat-nila-bleu-rhassoul", "botanical-indigofera-tinctoria-nila-powder", "exfoliante-corporal-nila-azul-aceite-argan-granel", "gommage-corps-nila-bleu-huile-argan-vrac", "jabon-negro-beldi-nila-azul-marroqui-mayorista", "micronized-cosmetic-grade-nila-powder", "moroccan-blue-nila-argan-exfoliating-scrub-base", "moroccan-blue-nila-beldi-black-soap-paste", "moroccan-blue-nila-ghassoul-brightening-mask-base", "polvo-nila-botanico-indigofera-tinctoria", "polvo-nila-micronizado-grado-cosmetico", "poudre-nila-botanique-indigofera-tinctoria", "poudre-nila-micronisee-grade-cosmetique", "savon-noir-beldi-nila-bleu-marocain-gros"]);
export function isRetiredProductSlug(slug: string): boolean { return retiredSlugs.has(slug); }
export function getProductBySlug(locale: Locale, slug: string): ProductItem | undefined { return products.find(p => p.slugs[locale] === slug || Object.values(p.slugs).includes(slug)); }
export function getProductSlugMap(product: ProductItem): Record<Locale,string> { return product.slugs; }
