import { Service, TeamMember, Testimonial, BlogArticle, FAQItem, MembershipTier, LuxuryPackage } from './types';

export const services: Service[] = [
  {
    id: 'bridal-makeover',
    title: 'Signature Royal Bridal Makeover & Styling',
    category: 'bridal',
    description: 'Elevate your bridal elegance with the ultimate signature makeover at SOHO Salon & Spa – Johar, the premier Bridal Salon Karachi. This high-end service offers a tailored combination of HD airbrush makeup, premium lash integration, hair design, and veil setting. Our bridal artisans conduct meticulous skin preparation and custom trials to ensure you radiate timeless beauty. We highlight your unique facial structures while utilizing waterproof, photo-friendly luxury cosmetic formulations from top-tier brands like Dior, Chanel, and Charlotte Tilbury, creating an exquisite look that lasts from your morning ceremony until the late-night celebrations.',
    keyBenefits: [
      'HD airbrush flawless finish with 18-hour stay',
      'Personalized pre-wedding skin consultation & trial',
      'Waterproof, sweat-resistant luxury cosmetics',
      'Premium mink eyelash styling & contouring',
      'Bridal hair styling, jewelry setting, and veil draping'
    ],
    duration: '240 mins',
    suitableFor: 'Brides looking for an ultra-premium, high-definition makeup finish that photographs flawlessly on their wedding day.',
    afterCare: 'Avoid touching your face or applying powder directly. Blot gently with oil-absorbing sheets. Use a luxury dual-phase makeup remover to cleanse.',
    price: 'PKR 65,000',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'keratin-spa',
    title: 'Therapeutic Keratin Restoration & Hair Spa',
    category: 'hair',
    description: 'Experience the best Hair Spa Karachi has to offer in the heart of Gulistan-e-Johar. Our Therapeutic Keratin Restoration is an intensive treatment designed to breathe life back into damaged, frizzy, or over-processed hair. We begin with a deep clarifying cleanse, followed by the precise application of hydrolyzed keratin proteins and natural botanicals. Under gentle micro-mist heat therapy, these premium nutrients penetrate deep into the hair shaft, reinforcing structural bonds. This luxury hair spa tames unruly curls, restores natural elasticity, blocks humidity, and imparts an incredible diamond-like shine that keeps your hair manageable, soft, and sleek for weeks.',
    keyBenefits: [
      'Eliminates up to 95% of frizz and dryness',
      'Infuses structural keratin proteins into brittle shafts',
      'Reverses chemical damage from over-coloring',
      'Reduces daily blow-drying time by 50%',
      'Seals hair cuticles to block Karachi humidity'
    ],
    duration: '120 mins',
    suitableFor: 'Clients with brittle, dry, frizzy, or chemically treated hair looking to restore smooth, sleek, and high-shine hair texture.',
    afterCare: 'Do not wash or tie your hair for 72 hours. Sleep exclusively on a silk pillowcase. Wash with sulfate-free and sodium chloride-free shampoo.',
    price: 'PKR 18,500',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'french-balayage',
    title: 'Luxury French Balayage & Bespoke Hair Coloring',
    category: 'hair',
    description: 'Transform your locks with the top-tier Hair Salon Karachi colorists. Our Luxury French Balayage is an artistic, hand-painted coloring technique that creates gorgeous, sun-kissed, natural-looking dimensions. Unlike foil highlights, balayage grows out beautifully without harsh demarcation lines. We use premium low-ammonia decolorizers infused with bond-builders to maintain absolute hair integrity. Followed by a custom acidic toner to refine your shade—whether it is a buttery blonde, warm caramel, or rich copper—this personalized service delivers soft gradients, beautiful movement, and a glossy, luxurious finish designed specifically for your skin tone and lifestyle.',
    keyBenefits: [
      'Individually hand-painted highlights for custom dimension',
      'Seamless, soft root blend with low-maintenance regrowth',
      'Bond-protecting plex treatment infused in dye',
      'Bespoke toning to neutralize brassiness',
      'Enhances natural movement and hair volume'
    ],
    duration: '180 mins',
    suitableFor: 'Clients wanting a natural, high-fashion color change with softer regrowth borders and minimal scalp styling irritation.',
    afterCare: 'Wash with color-protecting, sulfate-free shampoos. Rinse with cool water to lock in toner. Apply a deep-conditioning mask weekly.',
    price: 'PKR 24,000',
    image: 'https://images.unsplash.com/photo-1605497746444-ac9dbd39f4a5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gold-caviar-facial',
    title: 'Imperial Gold & Caviar Revitalizing Facial',
    category: 'skin',
    description: 'Pamper your skin with our signature Facial Services Karachi at Beauty Spa Johar. The Imperial Gold & Caviar Revitalizing Facial is an opulent skincare therapy designed to combat signs of aging, fatigue, and environmental stress. This advanced facial combines pure 24-karat gold leaf therapy with premium, nutrient-rich caviar extract. Through a process of deep exfoliation, micro-current toning, and specialized lymphatic drainage massage, we stimulate collagen production, lift facial contours, and speed up cellular renewal. The gold particles lock in moisture and brighten complexions, while caviar lipids provide deep essential fatty acids, leaving your skin instantly lifted, smooth, radiant, and youthful.',
    keyBenefits: [
      'Deep cellular nourishment with omega-3 rich caviar',
      'Infusion of 24K gold particles for instant luminance',
      'Micro-current stimulation for lifted facial contours',
      'Lymphatic massage to depuff and detoxify skin',
      'Triggers long-term collagen and elastin synthesis'
    ],
    duration: '90 mins',
    suitableFor: 'Clients with mature, dry, or dull skin who want an immediate anti-aging, lifting, and skin brightening result before major events.',
    afterCare: 'Avoid direct sun exposure for 48 hours. Apply broad-spectrum SPF 50 daily. Skip heavy makeup and physical scrubs for 24 hours.',
    price: 'PKR 12,500',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'deep-tissue-spa',
    title: 'Signature Deep Tissue Massage & Hot Stone Therapy',
    category: 'spa',
    description: 'Unwind in the best Spa in Karachi. This holistic body therapy combines muscle-releasing deep tissue manipulation with the warming comfort of smooth, mineral-rich basalt volcanic stones. Our master spa therapists locate areas of chronic tension, applying slow, firm strokes and targeted pressure to deep muscle layers and connective tissues. The placement of heated stones along key energy meridians melts away stress, improves circulation, and relaxes tight fibers. Perfect for busy professionals and wellness enthusiasts, this immersive treatment relieves body fatigue, eases joint stiffness, and induces a state of profound mental serenity and physical harmony.',
    keyBenefits: [
      'Alleviates chronic back, neck, and shoulder stiffness',
      'Heated basalt stones melt deeply nested muscle tension',
      'Boosts systemic circulation and lymphatic drainage',
      'Lowers cortisol (stress hormone) and eases anxiety',
      'Restores skeletal mobility and improves posture'
    ],
    duration: '75 mins',
    suitableFor: 'Individuals suffering from chronic muscle tightness, physical fatigue, stress, or those looking for a luxurious escape.',
    afterCare: 'Drink plenty of water to flush out lactic acid. Avoid intense physical workouts or hot showers for 24 hours. Rest and sleep.',
    price: 'PKR 9,500',
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'elysian-hydrafacial',
    title: 'Elysian Rejuvenating Hydrafacial & Detox',
    category: 'skin',
    description: 'Indulge in the ultimate skin purification at SOHO Salon & Spa – Johar, the undisputed leader in luxury facial treatments. The Elysian Hydrafacial utilizes advanced vortex-fusion technology to deeply cleanse, exfoliate, extract impurities, and hydrate your skin simultaneously. We infuse specialized serums packed with nourishing antioxidants, peptides, and high-potency hyaluronic acid. The treatment includes a gentle glycolic peel to sweep away dead skin cells, painless vacuum extraction for blackheads, and customized LED light therapy to soothe redness and combat blemishes. You will walk out with instantly clearer, plumper, and intensely hydrated skin with absolutely zero downtime.',
    keyBenefits: [
      'Vortex-extraction sweeps blackheads and sebum instantly',
      'Deep-infusion of multi-peptides and hyaluronic acid',
      'Includes gentle medical-grade chemical exfoliation',
      'Reduces fine lines, mild congestion, and pore sizes',
      'Soothes skin using professional LED phototherapy'
    ],
    duration: '60 mins',
    suitableFor: 'All skin types, including highly sensitive skin, looking for a fast, painless extraction and skin plumping glow with zero irritation.',
    afterCare: 'Avoid strenuous sweating or steam rooms for 24 hours. Keep skin highly hydrated and use mild cleansers. Apply daily sun protection.',
    price: 'PKR 14,000',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'soho-nail-spa',
    title: 'SOHO Signature Luxury Manicure & Pedicure Spa',
    category: 'nails',
    description: 'Treat your hands and feet to an extraordinary grooming experience at SOHO Salon & Spa – Johar. Our Signature Nail Spa goes far beyond basic nail shaping. We immerse your hands and feet in a warm, relaxing milk-and-honey soak, followed by a gentle organic sugar scrub to refine skin texture. Our skilled nail technicians provide precise cuticle care, professional nail shaping, and deep-kneading massage with ultra-hydrating collagen creams. A soothing, warm paraffin wax treatment is applied to seal in moisture and soften skin, followed by a flawless application of premium gel polish or a natural buffed-to-shine finish.',
    keyBenefits: [
      'Milk-and-honey therapeutic softening soak',
      'Organic gentle sugar scrub for intense exfoliation',
      'Nourishing warm paraffin wax mask for deep hydration',
      'Refined cuticle therapy and detailed nail shaping',
      'Long-lasting professional gel polish from top brands'
    ],
    duration: '75 mins',
    suitableFor: 'Clients looking to heal dry, cracked skin on hands and feet and wanting flawless, long-lasting premium nail aesthetics.',
    afterCare: 'Apply organic cuticle oil daily. Avoid exposing hands to harsh industrial detergents without wearing gloves. Avoid peeling gel polish.',
    price: 'PKR 6,000',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800'
  }
];

export const team: TeamMember[] = [
  {
    id: 'manager',
    name: 'Nida Sohail',
    role: 'Manager',
    experienceYears: 12,
    specializations: ['Luxury Hospitality', 'Salon Operations', 'Customer Relationship Management', 'Staff Development'],
    achievements: ['Awarded Salon Manager of the Year (Karachi Style Awards)', 'Certified Hospitality Excellence Director', 'Successfully managed three luxury spas across Pakistan'],
    bio: 'Nida is the backbone of SOHO Salon & Spa – Johar. With over a decade of luxury hospitality management experience, she ensures that every client who steps through our doors receives a world-class, seamless pampering experience. She specializes in designing bespoke loyalty programs and curating a relaxing, hygienic environment for our clients.',
    personalIntro: 'I believe luxury is not just about premium services—it is in the warmth of our welcome, the pristine hygiene of our equipment, and the absolute peace of mind we give to our esteemed clients.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'stylist',
    name: 'Yousuf Ali',
    role: 'Senior Hair Stylist',
    experienceYears: 15,
    specializations: ['Bespoke Hair Cuts', 'Vidal Sassoon Precision Cutting', 'Volume Blowouts', 'Keratin Transformations'],
    achievements: ['Sassoon Academy Alumnus (London)', 'Lead Hair Stylist for Karachi Fashion Week', 'Masterclass Trainer for luxury hairdressing academies in Pakistan'],
    bio: 'Yousuf is a master hair craftsman whose precision cuts and customized hair transformations have earned him a stellar reputation across Karachi. Trained at the world-renowned Sassoon Academy, Yousuf takes into account your facial structure, lifestyle, and hair texture to craft a hairstyle that is uniquely yours.',
    personalIntro: 'Hair is the ultimate accessory that you never take off. My mission is to give you a precise, luxurious cut that grows out beautifully and turns heads every single day.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'colorist',
    name: 'Farah Khan',
    role: 'Hair Color Specialist',
    experienceYears: 10,
    specializations: ['French Balayage', 'Ombre & Sombre', 'Color Corrections', 'Olaplex Bond Rebuilding'],
    achievements: ['L’Oréal Professionnel Certified Color Specialist', 'Recognized as Top 3 Colorists in Sindh', 'Pioneered custom organic-infusion coloring techniques locally'],
    bio: 'Farah is an artist whose canvas is your hair. She specializes in creating hand-painted Balayage gradients and complex color corrections while maintaining immaculate hair strength. Her absolute mastery of pigments ensures you get perfect tones without brassy or flat hues.',
    personalIntro: 'I do not just dye hair; I create dimensional art. Your hair’s integrity is my absolute priority, which is why I combine master formulation with deep-bond therapy.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'makeup-artist',
    name: 'Amara Siddiqui',
    role: 'Makeup Artist',
    experienceYears: 9,
    specializations: ['HD Airbrush Bridal Makeup', 'Contemporary Bridal Looks', 'Editorial Glam', 'Symphonic Contouring'],
    achievements: ['Trained by international celebrity makeup artists', 'Key Makeup Artist for major Pakistani Bridal Campaigns', '100% Client Satisfaction rating from over 500 brides'],
    bio: 'Amara is SOHO’s resident bridal makeup virtuoso. Known for her flawless HD Airbrush application and luminous skin finishes, Amara is highly sought after by brides in Gulistan-e-Johar and beyond. She customizes every look to balance classical bridal royalty with modern, soft aesthetic elegance.',
    personalIntro: 'Bridal makeup should never feel like a mask. My signature style is focused on revealing and magnifying your natural facial contours, making you feel royal and uniquely beautiful.',
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fce6e?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'skin-expert',
    name: 'Dr. Alisha Razvi',
    role: 'Skincare Expert',
    experienceYears: 8,
    specializations: ['Advanced Clinical Facials', 'Hydrafacial MD Therapy', 'Hyperpigmentation Treatments', 'Anti-Aging Protocols'],
    achievements: ['Post-graduate Diploma in Aesthetic Medicine', 'Certified Hydrafacial Practitioner', 'Author of several local skincare awareness blogs'],
    bio: 'Dr. Alisha is a certified aesthetician who treats skincare as a medical science. At SOHO Salon & Spa – Johar, she conducts computerized dermis evaluations before recommending tailored facials. She has successfully treated skin congestion, acne scarring, and sun damage for hundreds of Karachi clients.',
    personalIntro: 'Great makeup starts with exceptional skin. My goal is to detoxify, nourish, and rebuild your skin barrier from the deep layers up, ensuring a lifetime of natural radiance.',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'spa-therapist',
    name: 'Maria Santos',
    role: 'Spa Therapist',
    experienceYears: 11,
    specializations: ['Swedish Massage', 'Deep Tissue Recovery', 'Hot Volcanic Stone Massage', 'Aromatherapy Balancer'],
    achievements: ['Certified Wellness Coach (Bali Therapy Institute)', 'Specialized in pain relief and sports recovery', 'Pioneered holistic wellness combinations at SOHO Spa'],
    bio: 'Maria brings the ancient, healing massage techniques of Southeast Asia directly to Karachi. With over eleven years of high-end spa training, her therapeutic hands are unmatched in easing persistent back stiffness, calming hyperactive nervous systems, and resetting physical energy blocks.',
    personalIntro: 'In our fast-paced city life, silence and relief are rare luxuries. I design an immersive thermal massage experience that heals both your physical muscles and your spirit.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'nail-technician',
    name: 'Zoya Qureshi',
    role: 'Nail Technician',
    experienceYears: 7,
    specializations: ['Advanced Gel Extensions', 'SOHO Luxury Paraffin Manicures', 'Bespoke Nail Art', 'Structural Nail Repair'],
    achievements: ['Certified Master Gel Artist (Japan Nail Academy)', 'Recognized for intricate, hand-painted mini nail murals', 'Leader in strict nail hygiene and medical-grade sterilization'],
    bio: 'Zoya is SOHO’s nail artisan who turns fingertips into stunning statement pieces. From structurally flawless gel extensions to relaxing paraffin thermal manicures and custom hand-painted nail art, Zoya is known for her extreme attention to detail and obsession with nail hygiene.',
    personalIntro: 'Your hands tell your story. I aim to make that story absolutely gorgeous, clean, and durable with custom nail art that is custom-fit for your personal aesthetic.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=400'
  }
];

export const whyChooseUs = [
  {
    title: 'Experienced Beauty Professionals',
    description: 'Our team comprises London-trained stylists, certified aesthetic clinicians, and award-winning bridal artists who are true masters of their crafts, ensuring world-class service quality.'
  },
  {
    title: 'Premium, Gold-Standard Products',
    description: 'We never compromise on quality. We exclusively import and utilize luxury brands such as Dior, L’Oréal Professionnel, Kerastase, Olaplex, Charlotte Tilbury, and Hydrafacial MD.'
  },
  {
    title: 'Obsessive Medical-Grade Hygiene',
    description: 'Your health and safety are paramount. We enforce triple-step autoclave sterilization for metal tools, utilize eco-friendly disposable supplies, and sanitize stations thoroughly after every guest.'
  },
  {
    title: 'Personalized Dermis & Hair Consultations',
    description: 'We do not believe in one-size-fits-all. Every service begins with a complimentary, computer-assisted skin analysis or hair-health check to customize formulations for your biology.'
  },
  {
    title: 'State-of-the-Art Beauty Techniques',
    description: 'We are leaders in beauty innovation, offering high-tech HD airbrush bridal makeup, genuine vortex-fusion Hydrafacials, micro-mist thermal hair spas, and structural gel nail enhancements.'
  },
  {
    title: 'Relaxing, Peaceful Atmosphere',
    description: 'Designed as an elegant sensory sanctuary, our salon and spa feature calming aromatherapy diffusers, soundproof massage chambers, dim lighting, and soft, luxurious seating.'
  },
  {
    title: 'Affordable Luxury Pricing',
    description: 'We bring the prestige and elegance of global high-end spas directly to Gulistan-e-Johar, Karachi, delivering premium luxury treatments at accessible and highly competitive rates.'
  },
  {
    title: '100% Customer Satisfaction Guarantee',
    description: 'Our guest-first philosophy means your happiness is our ultimate mission. If a haircut or service is not exactly as you envisioned, we will adjust it to perfection, free of charge.'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sana Waseem',
    role: 'Bride from Gulistan-e-Johar',
    rating: 5,
    review: 'SOHO Salon & Spa - Johar se apna bridal makeup karwana mera sab se behtareen faisla tha! Yeh waqai Karachi ka sab se best Bridal Salon hai. Amara Siddiqui ne mujhe aisa kamaal ka HD Airbrush makeup look diya jo bilkul halka phulka tha aur photos me bohot hi haseen lag raha tha. Karachi ki shadeed garmi aur humidity me bhi yeh pura din bina kharab hue chalta raha. Staff ne mujhe bilkul shehzadiyon ki tarah treat kiya, baar baar chai puchi aur mera bhaari dupatta set karwaya. Waqai ek lajawab experience!',
    serviceReceived: 'Signature Royal Bridal Makeover',
    date: 'June 14, 2026'
  },
  {
    id: 't2',
    name: 'Kiran Raza',
    role: 'Corporate HR Executive',
    rating: 5,
    review: 'Mere baal heat styling ki wajah se bohot khushk, be-jaan aur kharab ho chuke thay. Yousuf Ali ne mujhe Therapeutic Keratin Restoration aur Hair Spa suggest kiya, aur sach me kamaal ho gaya! SOHO waqai Karachi ka sab se behtareen hair salon hai. Mere baal ab bohot silky, shiny aur bilkul frizz-free ho gaye hain. Pehle subah baal set karne me 30 minutes lagte thay aur ab sirf 5 minute me comb ho jate hain. In ka micro-mist heat treatment bohot sukoon-deh tha. Ab me har mahine yahan zaroor aongi!',
    serviceReceived: 'Therapeutic Keratin Restoration & Hair Spa',
    date: 'May 22, 2026'
  },
  {
    id: 't3',
    name: 'Aisha Mahmood',
    role: 'Lifestyle Blogger',
    rating: 5,
    review: 'Maine SOHO ka famous Imperial Gold & Caviar Revitalizing Facial karwaya, aur maza hi aa gaya! SOHO Karachi ka sab se behtareen luxury beauty salon hai. Dr. Alisha ne pehle meri skin ka detail me checkup kiya aur mujhe gold leaf ke benefits samjhaye. Facial massage se bohot sukoon mila aur meri skin par aisa zabardast glow aaya jo pure do hafte tak raha. Ab shoots me mujhe foundation ki bhi zaroorat nahi parti! Karachi me is se behtar facial service kahi nahi milegi.',
    serviceReceived: 'Imperial Gold & Caviar Revitalizing Facial',
    date: 'April 09, 2026'
  },
  {
    id: 't4',
    name: 'Zainab Jamil',
    role: 'Doctor, Johar Block 15',
    rating: 5,
    review: 'Ek busy doctor hone ki wajah se mujhe apne liye bilkul waqt nahi milta tha. Maine SOHO Spa me Deep Tissue Massage aur Hot Stone Therapy book ki. Maria Santos ke haathon me waqai jaadu hai! Garam volcanic stones ne mere kandhon aur gardan ka sara khichao aur dard bilkul khatam kar diya. Spa room bohot hi khamosh aur pur-sukoon tha, jisme halka music chal raha tha. Aisa lag raha tha ke me Gulistan-e-Johar me nahi balkay Bali me hoon. SOHO ko affordable luxury ke liye zaroor recommend karungi!',
    serviceReceived: 'Signature Deep Tissue Massage & Hot Stone Therapy',
    date: 'June 30, 2026'
  },
  {
    id: 't5',
    name: 'Mahnoor Siddiqui',
    role: 'University Student',
    rating: 5,
    review: 'Mujhe modern hair color chahiye tha to maine Farah Khan se French Balayage karwaya. She is the absolute queen of colors! SOHO Gulistan-e-Johar ka sab se best salon hai. Farah ne mere baalon me bohot hi khoobsurat caramel highlights paint kiye jo roots ke sath bohot natural lagte hain. Unho ne Olaplex use kiya jis se mere baal pehle se bhi zyada healthy aur mazboot lag rahe hain. If you are looking for high-end color and hair spa Karachi, look no further than SOHO Johar.',
    serviceReceived: 'Luxury French Balayage & Hair Coloring',
    date: 'June 18, 2026'
  },
  {
    id: 't6',
    name: 'Sarah Fatima',
    role: 'Mother of Three',
    rating: 5,
    review: 'SOHO Beauty Spa Johar ka Elysian Hydrafacial waqai lajawab hai. Meri skin par kafi blackheads aur pores block ho chuke thay. Dr. Alisha ne vortex extraction treatment kiya jo bilkul takleef-deh nahi tha. Mere pores ab bohot chote ho gaye hain aur face andar tak clean aur hydrated lag raha hai. In ka strict medical-grade hygiene standards mujhe bohot safe feel karwate hain. Team bohot professional aur friendly hai!',
    serviceReceived: 'Elysian Rejuvenating Hydrafacial',
    date: 'May 11, 2026'
  },
  {
    id: 't7',
    name: 'Hina Pervez',
    role: 'Bank Manager, Karachi',
    rating: 5,
    review: 'Zoya Qureshi nails ke maamle me genius hain! Maine yahan se SOHO Signature Luxury Manicure & Pedicure Spa karwaya. Warm milk-and-honey soak se bohot maza aaya aur organic scrub ne mere paon bohot narm-o-mulaim kar diye. Garam paraffin wax treatment se meri phati hui eeriyan bilkul theek ho gayin. She applied gel polish with perfect precision. SOHO Salon is extremely neat, aur in ki customer service ka koi muqabla nahi!',
    serviceReceived: 'SOHO Signature Luxury Manicure & Pedicure',
    date: 'May 28, 2026'
  },
  {
    id: 't8',
    name: 'Rabia Anwar',
    role: 'Bride-to-be',
    rating: 5,
    review: 'Maine yahan se apna engagement makeup karwaya aur me itni impress hui ke maine apna shaadi ka bridal package bhi foran book karwa liya! SOHO Karachi ka sab se bharose-mand luxury beauty salon hai. Amara ne mujhe bohot hi pyaara modern aur glowing dewy look diya jis ki sab ne bohot tareef ki. Inho ne mujhe bridal skincare guide bhi di aur free facials bhi diye. SOHO is best, aap is par aankhein band kar ke bharosa kar sakte hain!',
    serviceReceived: 'Bridal Trial & Skincare Consultation',
    date: 'June 25, 2026'
  }
];

export const pricingPackages: LuxuryPackage[] = [
  {
    id: 'pkg-royal',
    name: 'SOHO Royal Bridal Package',
    price: 'PKR 75,000',
    servicesIncluded: [
      'Signature HD Airbrush Bridal Makeup',
      'Luxury Veil, Jewelry, & Dupatta Draping',
      'Complimentary Imperial Gold & Caviar Facial (Worth 12,500)',
      'Complimentary Luxury Manicure & Pedicure (Worth 6,000)',
      'Bridal Hair Styling & Hair Spa Restorative Mask'
    ],
    description: 'Our ultimate luxury package curated for brides who demand nothing less than absolute perfection. Ensures complete skin, hair, and makeup transformation with royal treatment.',
    idealFor: 'Brides looking for a complete beauty transformation and stress-free pampering leading up to their wedding day.'
  },
  {
    id: 'pkg-glow',
    name: 'Imperial Skin & Body Rejuvenation',
    price: 'PKR 25,000',
    servicesIncluded: [
      'Elysian Rejuvenating Hydrafacial (Worth 14,000)',
      'Signature Deep Tissue & Hot Stone Massage (Worth 9,500)',
      'Luxury Hand & Foot Paraffin Moisturizing Treatment (Worth 4,500)',
      'Complimentary Herbal Infused Detox Tea'
    ],
    description: 'A deep detoxifying, rejuvenating, and relaxing experience designed to melt away physical tension, clear deep skin pores, and leave you with an extraordinary full-body glow.',
    idealFor: 'Busy professionals, tired mothers, or anyone seeking an immersive 3-hour self-care and body-reset retreat.'
  },
  {
    id: 'pkg-glam',
    name: 'SOHO Signature Hair & Glam Makeover',
    price: 'PKR 32,000',
    servicesIncluded: [
      'Luxury French Balayage & Bespoke Coloring (Worth 24,000)',
      'Precision Vidal Sassoon Haircut & Volume Blowout (Worth 6,500)',
      'Therapeutic Keratin Hair Spa Mask (Worth 5,500)',
      'Complimentary Custom Dermis Consultation'
    ],
    description: 'Transform your look completely with SOHO’s signature hair masterpiece. This high-end package covers bespoke coloring, precise structural cuts, and intensive bond repairs.',
    idealFor: 'Style-forward clients looking to radically upgrade their hair aesthetic, add dimensional color, and restore absolute hair health.'
  }
];

export const membershipTiers: MembershipTier[] = [
  {
    id: 'm-gold',
    name: 'SOHO Gold Guild',
    price: 'PKR 8,500',
    billing: 'monthly',
    icon: 'ShieldAlert',
    benefits: [
      '1 Complimentary Monthly Treatment (Choice of Hydrafacial or Hair Spa)',
      '15% Flat Discount on all individual salon and spa services',
      'Complimentary Beverage & Gourmet Chocolate Service on every visit',
      'Priority Booking with 24-hour advanced reservation guarantee',
      'Exclusive invitation to SOHO VIP trend masterclasses and seasonal previews'
    ]
  },
  {
    id: 'm-platinum',
    name: 'SOHO Platinum Elite',
    price: 'PKR 15,000',
    billing: 'monthly',
    icon: 'Award',
    benefits: [
      '2 Complimentary Monthly Treatments (Choose from Massage, Facials, or Coloring)',
      '25% Flat Discount on all salon, spa, and makeup services',
      'Unlimited complimentary VIP blow-dries & hair styling (Maximum 4 per month)',
      'Private VIP Luxury Styling Suite access during your appointments',
      'Complimentary Gift Vouchers (Worth PKR 5,000) for family or friends quarterly',
      'Dedicated personal concierge manager for immediate walk-in reservations'
    ]
  }
];

export const blogArticles: BlogArticle[] = [
  {
    id: 'b1',
    title: 'The Ultimate Bridal Beauty Timeline: A 6-Month Guide for Karachi Brides',
    metaDescription: 'Step-by-step 6-month countdown bridal skincare, hair spa, and makeup planning guide by SOHO Bridal Salon Karachi.',
    featuredImage: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=800',
    imageSuggestion: 'A beautiful bride in traditional red and gold lehenga looking gracefully downwards, soft focused, warm luxury lighting.',
    summary: 'Planning a wedding in Karachi involves hundreds of details, but your beauty timeline shouldn’t be a source of stress. SOHO Bridal Salon Karachi details the ultimate six-month countdown to guide your skin, hair, and wellness preparations for a flawless wedding day.',
    content: [
      'At 6 Months out, focus heavily on inner wellness and professional dermis evaluation. Dr. Alisha recommends starting a series of gentle exfoliation facials to target hyperpigmentation and uneven skin tone early on. This is also the ideal window to plan any structural hair changes, such as moving from deep dark dye to beautiful balayage tones.',
      'At 3 Months, initiate intensive hair spa therapies to restore structural moisture and elasticity. Book your bridal makeup trials with Amara Siddiqui to finalize your HD airbrush look. In the final month, prioritize deep hydration facials, avoid testing new harsh chemical skincare, and treat yourself to warm stone massages to keep wedding anxieties at bay. At SOHO Salon & Spa – Johar, we craft customized pre-bridal schedules to ensure you step onto your stage looking radiant, regal, and relaxed.'
    ],
    category: 'Bridal',
    readingTime: '5 mins read',
    cta: 'Book your bridal consultation today',
    publishedDate: 'June 12, 2026',
    author: 'Amara Siddiqui'
  },
  {
    id: 'b2',
    title: 'Why Sulfate-Free Haircare is a Must in Karachi’s Humid Climate',
    metaDescription: 'Understand how coastal humidity damages hair and why sulfate-free hair spas and shampoos protect your locks in Karachi.',
    featuredImage: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
    imageSuggestion: 'Luxury amber shampoo bottles sitting on a wet marble shelf with tropical green leaves in the soft background.',
    summary: 'Karachi’s coastal geographic location brings high humidity levels that swell hair cuticles, leading to frizz, dullness, and split ends. Traditional sulfate-heavy shampoos strip natural protective lipids, exacerbating the frizz. Learn why transitioning to a sulfate-free lifestyle protects your hair.',
    content: [
      'Sulfate chemicals are aggressive detergents that create luxurious lather but strip the natural protective oils of your hair, exposing the vulnerable core to Karachi’s salt-heavy sea air. This causes dye molecules to fade rapidly and breaks down professional keratin structures. Transitioning to sulfate-free formulas ensures that essential moisture remains locked inside the hair shaft, shielding it from external moisture absorption.',
      'At SOHO Salon & Spa – Johar, the leading Hair Salon Karachi, we exclusively incorporate sulfate-free, botanical-rich cleansers. Combining sulfate-free home care with our Therapeutic Keratin Restoration Hair Spa creates an impenetrable moisture barrier. This tames unruly frizz, locks in dimensional colors, and leaves your hair looking incredibly smooth, lustrous, and manageable in any Karachi season.'
    ],
    category: 'Hair Care',
    readingTime: '4 mins read',
    cta: 'Explore Hair Spa Treatments',
    publishedDate: 'May 30, 2026',
    author: 'Yousuf Ali'
  },
  {
    id: 'b3',
    title: 'The Science of Hydrafacials: How Vortex Extraction Transforms Skin',
    metaDescription: 'Discover the advanced multi-step science behind Hydrafacial MD vortex extraction, peptide infusion, and LED phototherapy.',
    featuredImage: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800',
    imageSuggestion: 'A professional clinical skincare machine probe touching a smooth cheek with micro-droplets of water, high-tech aesthetic aesthetic.',
    summary: 'While traditional clinical facials rely on manual pinching and steam, the Hydrafacial MD utilizes a patented vortex-fusion system to cleanse and hydrate. Dr. Alisha Razvi breaks down the advanced scientific steps of this revolutionary pore-purification therapy.',
    content: [
      'The magic of the Elysian Hydrafacial lies in its unique spiral tip, which generates a mini-vortex to sweep away dead skin cells, oil, and blackheads. Concurrently, it infuses the newly cleared skin with active exfoliating acids, such as glycolic and salicylic acids, loosening deep-seated debris. This allows painless extraction without leaving red marks or micro-tears on the skin barrier.',
      'In the final step, the device saturates the skin with customized, high-dose antioxidant peptides and low-molecular hyaluronic acid. This instantly plumps up dehydrated cells and smooths fine lines. At SOHO Beauty Spa Johar, we pair this treatment with medical-grade LED light therapy to destroy acne bacteria and accelerate healing. It is the ultimate facial service Karachi has to offer, delivering immediate results with zero recovery downtime.'
    ],
    category: 'Skincare',
    readingTime: '6 mins read',
    cta: 'Book an Elysian Hydrafacial',
    publishedDate: 'June 22, 2026',
    author: 'Dr. Alisha Razvi'
  },
  {
    id: 'b4',
    title: 'Balayage vs. Highlights: Demystifying Modern Hair Coloring Techniques',
    metaDescription: 'Confused between French balayage and traditional highlights? Learn the core differences in application, maintenance, and visual outcome.',
    featuredImage: 'https://images.unsplash.com/photo-1605497746444-ac9dbd39f4a5?auto=format&fit=crop&q=80&w=800',
    imageSuggestion: 'Close-up of beautiful, textured, wavy hair reflecting light, showcasing soft caramel and golden hand-painted gradients.',
    summary: 'Selecting the perfect hair coloring method can be overwhelming with so many terms. If you are confused between French balayage and foil highlights, our master hair colorist Farah Khan clarifies the visual outcomes, techniques, and maintenance requirements.',
    content: [
      'Traditional highlights utilize structured aluminum foils to bleach hair strands from root to tip in a symmetrical pattern. This creates high contrast and bright, uniform lines, but requires root touch-ups every 4 to 6 weeks to avoid harsh root lines. On the other hand, French Balayage is an artistic, hand-painted coloring technique. The color is applied softly at the roots and becomes richer towards the ends, creating a sun-kissed, natural look.',
      'Because balayage mimics natural hair gradients, it grows out seamlessly. Many of our clients at SOHO, the luxury Hair Salon Karachi, go up to six months before needing a touch-up, making it incredibly low-maintenance and cost-effective. We protect every color treatment with premium plex-bond rebuilders, ensuring your locks remain soft, hydrated, and remarkably strong.'
    ],
    category: 'Hair Coloring',
    readingTime: '5 mins read',
    cta: 'Reserve a Color Consultation',
    publishedDate: 'June 05, 2026',
    author: 'Farah Khan'
  },
  {
    id: 'b5',
    title: 'The Therapeutic Benefits of Hot Stone Massage for Modern Professionals',
    metaDescription: 'How hot basalt stone therapy and Swedish massage relieve corporate stress, soothe muscle pain, and enhance deep sleep cycles.',
    featuredImage: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800',
    imageSuggestion: 'Polished black stones aligned neatly along the back of a relaxed model, soft ambient spa candles flickering in the background.',
    summary: 'Sitting in an office chair for eight hours daily leads to compressed spine muscles, neck strain, and physical exhaustion. Maria Santos explains how SOHO’s deep tissue hot stone massage acts as a scientific healing therapy for modern corporate professionals.',
    content: [
      'The application of smooth, heated basalt volcanic stones acts as an extension of the therapist’s hands. The deep thermal heat relaxes tensed muscle fibers, dilating local blood vessels and increasing oxygenated blood flow throughout the body. This allows the therapist to manipulate deep tissue layers effectively without causing sharp discomfort or pain.',
      'Additionally, the rhythmic stone placement along neural pathways calms the sympathetic nervous system, slowing down racing thoughts and reducing stress hormones. Many clients report falling into deep, healing sleep cycles right on our spa beds. Indulging in a monthly hot stone massage at SOHO Spa in Karachi is a vital investment in your mental and physical health, helping you reclaim a balanced, stress-free life.'
    ],
    category: 'Body Spa',
    readingTime: '5 mins read',
    cta: 'Book a Rejuvenating Massage',
    publishedDate: 'May 18, 2026',
    author: 'Maria Santos'
  },
  {
    id: 'b6',
    title: 'How to Protect Your Hair from Heat Damage and Sun Exposure in Sindh',
    metaDescription: 'Pro tips to shield your hair from the harsh summer sun of Karachi, saline winds, and styling iron damage.',
    featuredImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
    imageSuggestion: 'A beautiful young woman smiling with gorgeous flowing healthy hair under a soft golden sun, side-profile view.',
    summary: 'With Karachi temperatures rising and saline winds blowing from the Arabian Sea, our hair takes a constant beating. Yousuf Ali offers vital professional advice on keeping your locks hydrated, vibrant, and fully protected from thermal damage.',
    content: [
      'Unprotected exposure to ultraviolet (UV) rays oxidizes hair pigments, drying out protective natural keratin and making strands brittle and prone to breakage. Saline coastal air also draws out internal moisture, leaving hair looking dull and frizzy. To prevent this, always apply a lightweight UV-filtering leave-in conditioner before heading out.',
      'Before using styling flat irons or blow-dryers, apply a high-quality thermal protectant that shields hair up to 230°C. At SOHO, the premier Best Salon in Gulistan-e-Johar, we suggest incorporating our Therapeutic Hair Spa Karachi once a month. This intensive therapy locks in structural proteins and hydrates depleted shafts, keeping your hair resilient, shiny, and fully protected all year round.'
    ],
    category: 'Hair Care',
    readingTime: '4 mins read',
    cta: 'Explore Hair Treatment Options',
    publishedDate: 'April 20, 2026',
    author: 'Yousuf Ali'
  },
  {
    id: 'b7',
    title: 'Unveiling the Glow: The Power of 24K Gold and Caviar in Luxury Skincare',
    metaDescription: 'Why high-end luxury ingredients like pure 24K gold and caviar extract are essential for premium anti-aging skincare.',
    featuredImage: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800',
    imageSuggestion: 'Luxurious gold facial cream scooped on a dark stone slab, reflecting soft gold particles and ambient luxury studio light.',
    summary: 'Throughout history, gold has been valued for its unique age-defying properties. When combined with premium caviar lipids, it creates one of the most effective anti-aging treatments available. Learn how these ingredients work together to rejuvenate your skin.',
    content: [
      'Pure 24-karat gold leaf works as a natural antioxidant, soothing skin inflammation, brightening dull areas, and slow-releasing active ingredients. It prevents collagen degradation, preserving the plumpness of the dermis. Caviar extract is rich in essential amino acids, minerals, and omega-3 lipids. These mimic cellular lipid structures, reinforcing weak skin barriers and providing deep hydration.',
      'SOHO’s Imperial Gold & Caviar Facial combines these two ingredients with expert micro-current toning. This medical-grade technology lifts saggy facial contours and boosts cell renewal. If you are searching for premium facial services Karachi, this facial offers immediate brightness, incredible softness, and long-term youthfulness.',
    ],
    category: 'Skincare',
    readingTime: '6 mins read',
    cta: 'Reserve Imperial Facial',
    publishedDate: 'March 14, 2026',
    author: 'Dr. Alisha Razvi'
  },
  {
    id: 'b8',
    title: 'The Art of Nail Care: Why Paraffin Treatments are More Than Just Luxury',
    metaDescription: 'Explore the therapeutic benefits of paraffin wax manicures, skin hydration, and joint relief by Zoya Qureshi.',
    featuredImage: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800',
    imageSuggestion: 'An aesthetic shot of hands covered in smooth white moisturizing cream, elegant pastel pink polished nails.',
    summary: 'Many view a paraffin wax treatment as an optional luxury, but it is actually a highly effective therapy for deep skin hydration and joint relief. SOHO’s nail expert Zoya Qureshi explains the physiological benefits of warm paraffin therapy.',
    content: [
      'Paraffin is a natural emollient that melts at a comfortable temperature. Immersing hands or feet in warm liquid paraffin opens pores, allowing rich moisturizers to absorb deep into the skin. When the wax cools and hardens, it seals in moisture, leaving dry, cracked skin incredibly soft and fully restored.',
      'Additionally, the warmth of the wax is highly therapeutic, helping to relieve stiff joints, ease typing strain, and reduce muscle aches in your hands and feet. Incorporating a paraffin spa into your manicure at SOHO, the luxury Beauty Spa Johar, is the perfect way to keep your hands and feet healthy, pain-free, and beautiful.'
    ],
    category: 'Nail Care',
    readingTime: '3 mins read',
    cta: 'Book Luxury Manicure & Pedicure',
    publishedDate: 'February 28, 2026',
    author: 'Zoya Qureshi'
  },
  {
    id: 'b9',
    title: 'Bridal Makeup Trends 2026: The Rise of HD Airbrush and Dewy Finishes',
    metaDescription: 'Get the latest insight on bridal makeup trends for 2026, comparing matte finishes with HD airbrush and luminous dewy styling.',
    featuredImage: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800',
    imageSuggestion: 'High definition close-up of a bride with elegant soft brown smokey eyes, perfect glowing dewy skin, and soft rose lipstick.',
    summary: 'The bridal beauty landscape has evolved significantly. Heavy, cakey matte makeup has been replaced by natural, luminous, and camera-ready dewy finishes. Our chief bridal stylist Amara Siddiqui shares the hottest bridal trends for the upcoming wedding season.',
    content: [
      'Modern brides are choosing radiant, healthy-looking skin over heavy, thick makeup. HD Airbrush technology sprays a fine mist of micro-pigments, creating a flawless, thin layer that blends naturally with your skin. This technique covers blemishes perfectly while allowing your skin’s natural texture to shine through, looking beautiful both in person and on camera.',
      'Monochromatic makeup—using matching soft rose, peach, or bronze tones on eyes, cheeks, and lips—is also highly popular. At SOHO Salon & Spa – Johar, the premier Bridal Salon Karachi, we combine HD airbrushing with deep hydration prep. This ensures your bridal look remains fresh, radiant, and smudge-proof throughout your wedding day.'
    ],
    category: 'Bridal',
    readingTime: '5 mins read',
    cta: 'Explore Bridal Packages',
    publishedDate: 'January 15, 2026',
    author: 'Amara Siddiqui'
  },
  {
    id: 'b10',
    title: 'A Guide to Salon Etiquette: Booking, Consultations, and Perfect Aftercare',
    metaDescription: 'Master the art of salon visits. Learn about pre-service consultations, on-time arrivals, and follow-up beauty maintenance.',
    featuredImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
    imageSuggestion: 'A warm and welcoming salon reception desk with polished marble counter, elegant flower vase, and friendly staff.',
    summary: 'A luxury salon visit should be a relaxing, seamless experience. Understanding simple salon etiquette—from booking to aftercare—helps you get the most out of your appointments. Nida Sohail offers practical tips for a perfect salon visit.',
    content: [
      'To ensure a seamless visit, we highly recommend booking your appointments in advance rather than walking in. This guarantees you get your preferred stylist or therapist without waiting. Arriving 10 minutes early allows you to check in, enjoy a complimentary beverage, and start your consultation in a relaxed state of mind.',
      'Always share any skin sensitivities, allergies, or previous hair chemical treatments during your initial consultation. This helps our team customize their techniques and formulations safely. Following the recommended home aftercare—such as using sulfate-free shampoos after a hair spa—is essential to preserve your results and keep your skin and hair looking gorgeous.'
    ],
    category: 'Lifestyle',
    readingTime: '4 mins read',
    cta: 'Read Our Treatment Guides',
    publishedDate: 'January 02, 2026',
    author: 'Nida Sohail'
  }
];

export const faqs: FAQItem[] = [
  {
    id: 'f1',
    question: 'How do I book an appointment at SOHO Salon & Spa – Johar?',
    answer: 'You can easily book your appointment through our interactive online Booking Wizard, by calling our reception desk at +92-21-34689001, or by sending us a quick message on WhatsApp at +92-333-7646764. We highly recommend booking in advance, especially for weekend slots and bridal packages.',
    category: 'appointments'
  },
  {
    id: 'f2',
    question: 'Where exactly is SOHO Salon & Spa located in Gulistan-e-Johar?',
    answer: 'We are beautifully situated at Plot SB-12, Block 15, Main University Road, Gulistan-e-Johar, Karachi (directly opposite Millennium Mall, next to the VIP Residency Tower). Our location offers secure, dedicated valet parking for all our esteemed guests.',
    category: 'policies-payments'
  },
  {
    id: 'f3',
    question: 'Do you accept walk-ins, or is pre-booking mandatory?',
    answer: 'While we always welcome walk-ins and do our best to accommodate them, bookings are highly recommended. Pre-booking ensures you are paired with your preferred stylist or therapist immediately upon arrival, avoiding any wait time.',
    category: 'appointments'
  },
  {
    id: 'f4',
    question: 'What is your cancellation or rescheduling policy?',
    answer: 'We kindly ask that you notify us at least 24 hours in advance if you need to cancel or reschedule your appointment. This allows us to offer the slot to other guests on our waiting list. Cancellations made with less than 24 hours notice may incur a 20% fee on your next booking.',
    category: 'policies-payments'
  },
  {
    id: 'f5',
    question: 'Which payment methods do you accept at SOHO Johar?',
    answer: 'For your convenience, we accept cash, all major credit and debit cards (Visa, MasterCard, UnionPay), direct bank transfers, and mobile payments (EasyPaisa, JazzCash). All transactions are fully encrypted, secure, and card-processor compliant.',
    category: 'policies-payments'
  },
  {
    id: 'f6',
    question: 'Do you offer customized bridal makeup packages?',
    answer: 'Yes, we specialize in luxury bridal makeovers! Our signature bridal packages are fully customizable and include pre-wedding skin evaluations, trial makeups, customized hairstyles, nail extensions, and veil draping. We also offer luxurious private bridal suites.',
    category: 'bridal'
  },
  {
    id: 'f7',
    question: 'How early should a bride book her wedding makeover with Amara?',
    answer: 'Because Amara Siddiqui is highly sought after by brides across Karachi, we strongly recommend booking your bridal makeover 3 to 6 months in advance. This secures your dates and allows us to design your pre-bridal skin and hair care schedule.',
    category: 'bridal'
  },
  {
    id: 'f8',
    question: 'What makes HD Airbrush Bridal Makeup different from traditional makeup?',
    answer: 'HD Airbrush Makeup uses a compressed air stylus to apply a fine, weightless mist of specialized cosmetics. This creates a flawless, thin, and highly durable layer that covers blemishes perfectly while looking incredibly natural and photographing beautifully under high-definition cameras.',
    category: 'bridal'
  },
  {
    id: 'f9',
    question: 'What are the benefits of your Therapeutic Keratin Restoration?',
    answer: 'This premium treatment infuses high-potency hydrolyzed proteins deep into dry or brittle hair shafts. It seals damaged cuticles, eliminates up to 95% of frizz, blocks Karachi’s coastal humidity, adds incredible shine, and cuts your daily styling time in half.',
    category: 'treatments'
  },
  {
    id: 'f10',
    question: 'Is a Keratin hair treatment safe for colored or highlighted hair?',
    answer: 'Yes, absolutely! Our Therapeutic Keratin Restoration is completely safe and highly recommended for colored hair. It seals in dye molecules, prevents premature color fading, and rebuilds the chemical bonds that may have been damaged during coloring.',
    category: 'treatments'
  },
  {
    id: 'f11',
    question: 'How long does the hair smoothing effect of a Keratin treatment last?',
    answer: 'With proper aftercare, such as washing with sulfate-free and sodium-chloride-free shampoos, your keratin hair treatment will remain sleek, shiny, and frizz-free for 12 to 16 weeks, depending on your natural hair texture.',
    category: 'treatments'
  },
  {
    id: 'f12',
    question: 'What skincare brands do you use for your premium facial services?',
    answer: 'We exclusively utilize imported, professional skincare lines including Hydrafacial MD, Dermalogica, Janssen Cosmetics, and our luxury signature 24K Gold and Caviar formulas. All products are selected based on your skin type.',
    category: 'treatments'
  },
  {
    id: 'f13',
    question: 'How many sessions of the Hydrafacial do I need for visible results?',
    answer: 'You will see an immediate, gorgeous skin glow and deep pore purification after your very first Elysian Hydrafacial! For long-term skin health, pore minimization, and anti-aging benefits, we recommend a monthly session.',
    category: 'treatments'
  },
  {
    id: 'f14',
    question: 'Is the Imperial Gold & Caviar Facial suitable for acne-prone skin?',
    answer: 'While gold has excellent anti-inflammatory properties, we recommend our specialized Elysian Hydrafacial with salicylic infusion for active acne. Once the acne is calm, the Imperial Gold Facial is perfect for fading scars and restoring radiance.',
    category: 'treatments'
  },
  {
    id: 'f15',
    question: 'What are the heated basalt stones used for in your massage therapy?',
    answer: 'The heated basalt volcanic stones are placed along key energy points of your body. The gentle thermal heat penetrates deep into muscle layers, melting away chronic tension, dilating blood vessels, and calming the nervous system for ultimate relaxation.',
    category: 'spa'
  },
  {
    id: 'f16',
    question: 'Do you offer private, gender-segregated spa facilities?',
    answer: 'Yes, absolutely. SOHO Salon & Spa – Johar maintains strict privacy and security standards. Our body massage rooms, facial suites, and changing rooms are fully private and gender-segregated to ensure absolute comfort.',
    category: 'spa'
  },
  {
    id: 'f17',
    question: 'What is your sterilization process for manicure and pedicure tools?',
    answer: 'Your safety is our top priority. All metal nail instruments undergo a strict medical-grade, triple-step autoclave sterilization process. Single-use items like nail files, buffers, and foot liners are discarded after each client.',
    category: 'treatments'
  },
  {
    id: 'f18',
    question: 'How can I buy a SOHO Salon & Spa Gift Voucher?',
    answer: 'You can easily purchase a Gift Voucher online through our website’s interactive Gift Card page or at our salon reception desk. You can customize the voucher amount, select a theme, and print or email it directly to your recipient.',
    category: 'policies-payments'
  },
  {
    id: 'f19',
    question: 'What benefits do your SOHO Guild memberships offer?',
    answer: 'Our memberships offer exceptional luxury and value, including complimentary monthly treatments (such as Hydrafacials or Massages), flat discounts up to 25% on all salon services, priority booking, and access to our private VIP styling suites.',
    category: 'policies-payments'
  },
  {
    id: 'f20',
    question: 'Do you use low-ammonia or organic hair coloring products?',
    answer: 'Yes, we exclusively use premium, professional low-ammonia hair coloring lines from L’Oréal Professionnel and Kérastase. These are infused with protective conditioning oils and bond-builders to protect your hair and scalp during coloring.',
    category: 'treatments'
  }
];

export const seoMetadata: Record<string, any> = {
  home: {
    title: 'SOHO Salon & Spa - Johar | Best Salon in Gulistan-e-Johar Karachi',
    metaDescription: 'Discover SOHO Salon & Spa – Johar, the top luxury beauty salon in Gulistan-e-Johar, Karachi. Offering world-class hair spa, facial services, and HD airbrush bridal makeup.',
    ogTitle: 'SOHO Salon & Spa - Johar | Luxury Beauty Salon Karachi',
    ogDescription: 'Experience the pinnacle of affordable luxury beauty in Gulistan-e-Johar, Karachi. Book hair, skin, bridal, and massage treatments today.',
    twitterTitle: 'SOHO Salon & Spa - Johar | Beauty Spa Johar',
    twitterDescription: 'Experience premium styling, advanced Hydrafacials, and royal bridal makeovers opposite Millennium Mall, Karachi.',
    canonicalUrl: 'https://sohosalonjohar.pk',
    imageAltText: 'Luxury interior of SOHO Salon & Spa – Johar featuring elegant styling chairs and gold accents',
    schemaMarkup: {
      '@context': 'https://schema.org',
      '@type': 'BeautySalon',
      'name': 'SOHO Salon & Spa - Johar',
      'image': 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
      'url': 'https://sohosalonjohar.pk',
      'telephone': '+922134689001',
      'priceRange': '$$',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Plot SB-12, Block 15, Main University Road, Gulistan-e-Johar',
        'addressLocality': 'Karachi',
        'addressRegion': 'Sindh',
        'postalCode': '75210',
        'addressCountry': 'PK'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': '24.9142',
        'longitude': '67.1245'
      },
      'openingHoursSpecification': {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        'opens': '11:00',
        'closes': '21:00'
      }
    }
  },
  services: {
    title: 'Luxury Hair & Skin Treatments | SOHO Salon & Spa Karachi',
    metaDescription: 'Browse the full service menu of SOHO Salon Johar. High-end hair spa, French balayage, Hydrafacials, and Bridal Makeup Karachi.',
    ogTitle: 'Premium Services Menu | SOHO Salon & Spa Johar',
    ogDescription: 'Explore our comprehensive list of customized hair, skin, nail, and bridal services in Karachi.',
    twitterTitle: 'Premium Beauty & Spa Services | SOHO Johar',
    twitterDescription: 'From clinical Hydrafacials to heated basalt stone massages, pamper yourself in the heart of Gulistan-e-Johar.',
    canonicalUrl: 'https://sohosalonjohar.pk/services',
    imageAltText: 'Aesthetic facial treatment being performed on a client at SOHO Spa',
    schemaMarkup: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'serviceType': 'Beauty and Wellness Services',
      'provider': {
        '@type': 'BeautySalon',
        'name': 'SOHO Salon & Spa - Johar'
      },
      'areaServed': {
        '@type': 'AdministrativeArea',
        'name': 'Karachi'
      }
    }
  },
  bridal: {
    title: 'Signature Royal Bridal Makeup | Best Bridal Salon Karachi',
    metaDescription: 'Book your royal wedding look with SOHO Bridal Salon Karachi. Offering HD Airbrush bridal makeup, jewelry draping, and pre-bridal facials.',
    ogTitle: 'Royal Bridal Makeup & Makeovers | SOHO Johar',
    ogDescription: 'Transform into a classic royal bride with HD Airbrush cosmetics and customized hair design by Amara Siddiqui.',
    twitterTitle: 'Bridal Makeup Karachi | SOHO Salon Johar',
    twitterDescription: 'Exquisite, waterproof, 18-hour HD airbrush makeup for Karachi brides. Secure your booking today.',
    canonicalUrl: 'https://sohosalonjohar.pk/bridal',
    imageAltText: 'Gorgeous Pakistani bride showcasing flawless wedding day makeup and traditional gold jewelry',
    schemaMarkup: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      'name': 'SOHO Signature Royal Bridal Makeover',
      'description': 'Premium high-definition airbrush wedding makeup, styling, and veil setting for modern Karachi brides.',
      'offers': {
        '@type': 'Offer',
        'price': '65000',
        'priceCurrency': 'PKR',
        'availability': 'https://schema.org/PreOrder'
      }
    }
  },
  blog: {
    title: 'Karachi Beauty & Haircare Blog | SOHO Salon & Spa',
    metaDescription: 'Read professional beauty, skincare, and hair spa Karachi tips. Written by certified stylists and aesthetic experts in Karachi.',
    ogTitle: 'SOHO Beauty, Hair, & Wellness Blog',
    ogDescription: 'Read the latest trends, aftercare tips, and skincare advice from the experts at Gulistan-e-Johar’s best salon.',
    twitterTitle: 'SOHO Salon Johar Blog | Hair & Skincare Tips',
    twitterDescription: 'Professional guides on surviving Karachi’s humidity, clinical facial science, and bridal trends.',
    canonicalUrl: 'https://sohosalonjohar.pk/blog',
    imageAltText: 'A modern, styled flatlay of luxury skincare bottles and hair serums',
    schemaMarkup: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      'name': 'SOHO Salon & Spa - Johar Blog',
      'description': 'Bespoke beauty, hair, skin, and spa guides tailored for Karachi residents.'
    }
  }
};
