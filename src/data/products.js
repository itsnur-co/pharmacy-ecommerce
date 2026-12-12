import { asset } from '../lib/assets'

// Sample pharmacy catalog data for the demo. Replace with real API data later.
export const categories = [
  { id: 'all', name: 'All Products' },
  { id: 'medicine', name: 'Medicine' },
  { id: 'vitamins', name: 'Vitamins & Supplements' },
  { id: 'personal-care', name: 'Personal Care' },
  { id: 'baby-care', name: 'Baby Care' },
  { id: 'devices', name: 'Health Devices' },
  { id: 'first-aid', name: 'First Aid' },
  { id: 'diabetes-care', name: 'Diabetes Care' },
  { id: 'skin-care', name: 'Skin Care' },
  { id: 'dental-care', name: 'Dental Care' },
  { id: 'herbal', name: 'Herbal & Ayurvedic' },
  { id: 'surgical', name: 'Surgical & Dressing' },
  { id: 'home-care', name: 'Home Care' },
]

export const products = [
  { id: 1, img: asset('images/products/p1.webp'), name: 'Paracetamol 500mg', brand: 'Napa · Beximco', category: 'medicine', price: 60, oldPrice: 80, unit: '30 tablets', reviews: 412, rating: 4.8, rx: false, tag: 'Best Seller' },
  { id: 2, img: asset('images/products/p2.webp'), name: 'Vitamin C 1000mg', brand: 'Nature Made', category: 'vitamins', price: 850, oldPrice: 1050, unit: '20 effervescent tablets', reviews: 268, rating: 4.7, rx: false, tag: '' },
  { id: 3, img: asset('images/products/p3.webp'), name: 'Omeprazole 20mg', brand: 'Beximco', category: 'medicine', price: 140, oldPrice: 0, unit: '50 capsules', reviews: 187, rating: 4.6, rx: true, tag: '' },
  { id: 4, img: asset('images/products/p4.webp'), name: 'Digital Thermometer', brand: 'Omron', category: 'devices', price: 350, oldPrice: 450, unit: '1 piece', reviews: 521, rating: 4.9, rx: false, tag: 'Popular' },
  { id: 5, img: asset('images/products/p5.webp'), name: 'Cetirizine 10mg', brand: 'Renata', category: 'medicine', price: 90, oldPrice: 0, unit: '100 tablets', reviews: 143, rating: 4.5, rx: false, tag: '' },
  { id: 6, img: asset('images/products/p6.webp'), name: 'Baby Diaper Pant M', brand: 'Huggies', category: 'baby-care', price: 1150, oldPrice: 1350, unit: '48 pieces', reviews: 356, rating: 4.8, rx: false, tag: '' },
  { id: 7, img: asset('images/products/p7.webp'), name: 'Hand Sanitizer 200ml', brand: 'Sepnil', category: 'personal-care', price: 180, oldPrice: 220, unit: '200 ml', reviews: 229, rating: 4.4, rx: false, tag: '' },
  { id: 8, img: asset('images/products/p8.webp'), name: 'First Aid Box', brand: 'MediKit', category: 'first-aid', price: 950, oldPrice: 1200, unit: '42 items', reviews: 98, rating: 4.7, rx: false, tag: 'New' },
  { id: 9, img: asset('images/products/p9.webp'), name: 'Vitamin D3 2000 IU', brand: 'HealthAid', category: 'vitamins', price: 720, oldPrice: 0, unit: '60 softgels', reviews: 176, rating: 4.6, rx: false, tag: '' },
  { id: 10, img: asset('images/products/p10.webp'), name: 'Blood Pressure Monitor', brand: 'Omron', category: 'devices', price: 2850, oldPrice: 3400, unit: '1 piece', reviews: 467, rating: 4.9, rx: false, tag: 'Popular' },
  { id: 11, img: asset('images/products/p11.webp'), name: 'Amoxicillin 250mg', brand: 'Square', category: 'medicine', price: 220, oldPrice: 0, unit: '50 capsules', reviews: 154, rating: 4.5, rx: true, tag: '' },
  { id: 12, img: asset('images/products/p12.webp'), name: 'Moisturizing Cream', brand: 'CeraVe', category: 'skin-care', price: 1450, oldPrice: 1750, unit: '177 ml', reviews: 389, rating: 4.8, rx: false, tag: '' },
  { id: 13, img: asset('images/products/p5.webp'), name: 'Ibuprofen 400mg', brand: 'Renata', category: 'medicine', price: 120, oldPrice: 150, unit: '30 tablets', reviews: 203, rating: 4.5, rx: false, tag: '' },
  { id: 14, img: asset('images/products/p1.webp'), name: 'Losartan 50mg', brand: 'Square', category: 'medicine', price: 210, oldPrice: 0, unit: '30 tablets', reviews: 156, rating: 4.6, rx: true, tag: '' },
  { id: 15, img: asset('images/products/p3.webp'), name: 'Montelukast 10mg', brand: 'Beximco', category: 'medicine', price: 320, oldPrice: 380, unit: '30 tablets', reviews: 98, rating: 4.4, rx: true, tag: '' },
  { id: 16, img: asset('images/products/p2.webp'), name: 'Multivitamin Daily', brand: 'Nature Made', category: 'vitamins', price: 950, oldPrice: 1150, unit: '60 tablets', reviews: 234, rating: 4.7, rx: false, tag: '' },
  { id: 17, img: asset('images/products/p9.webp'), name: 'Omega-3 Fish Oil 1000mg', brand: 'HealthAid', category: 'vitamins', price: 1150, oldPrice: 0, unit: '90 softgels', reviews: 187, rating: 4.6, rx: false, tag: '' },
  { id: 18, img: asset('images/products/p2.webp'), name: 'Calcium + Vitamin D3', brand: 'Nature Made', category: 'vitamins', price: 780, oldPrice: 920, unit: '100 tablets', reviews: 142, rating: 4.5, rx: false, tag: '' },
  { id: 19, img: asset('images/products/p12.webp'), name: 'Sunscreen Lotion SPF 50', brand: 'CeraVe', category: 'personal-care', price: 1250, oldPrice: 1490, unit: '50 ml', reviews: 264, rating: 4.7, rx: false, tag: '' },
  { id: 20, img: asset('images/products/p7.webp'), name: 'Antiseptic Liquid', brand: 'Sepnil', category: 'personal-care', price: 160, oldPrice: 190, unit: '250 ml', reviews: 318, rating: 4.6, rx: false, tag: '' },
  { id: 21, img: asset('images/products/p12.webp'), name: 'Gentle Face Wash', brand: 'CeraVe', category: 'personal-care', price: 890, oldPrice: 1050, unit: '150 ml', reviews: 176, rating: 4.5, rx: false, tag: '' },
  { id: 22, img: asset('images/products/p6.webp'), name: 'Baby Wipes Gentle', brand: 'Huggies', category: 'baby-care', price: 420, oldPrice: 480, unit: '72 wipes', reviews: 289, rating: 4.8, rx: false, tag: '' },
  { id: 23, img: asset('images/products/p6.webp'), name: 'Baby Lotion 200ml', brand: 'Huggies', category: 'baby-care', price: 550, oldPrice: 0, unit: '200 ml', reviews: 158, rating: 4.7, rx: false, tag: '' },
  { id: 24, img: asset('images/products/p10.webp'), name: 'Nebulizer Machine', brand: 'Omron', category: 'devices', price: 2450, oldPrice: 2900, unit: '1 piece', reviews: 87, rating: 4.6, rx: false, tag: '' },
  { id: 25, img: asset('images/products/p4.webp'), name: 'Pulse Oximeter', brand: 'Omron', category: 'devices', price: 1350, oldPrice: 1600, unit: '1 piece', reviews: 342, rating: 4.8, rx: false, tag: '' },
  { id: 26, img: asset('images/products/p10.webp'), name: 'Glucometer Kit', brand: 'Omron', category: 'diabetes-care', price: 1650, oldPrice: 1950, unit: 'Meter + 10 strips', reviews: 264, rating: 4.7, rx: false, tag: 'Popular' },
  { id: 27, img: asset('images/products/p4.webp'), name: 'Glucose Test Strips', brand: 'Omron', category: 'diabetes-care', price: 980, oldPrice: 1100, unit: '50 strips', reviews: 198, rating: 4.6, rx: false, tag: '' },
  { id: 28, img: asset('images/products/p12.webp'), name: 'Diabetic Care Foot Cream', brand: 'HealthAid', category: 'diabetes-care', price: 640, oldPrice: 0, unit: '100 ml', reviews: 76, rating: 4.4, rx: false, tag: '' },
  { id: 29, img: asset('images/products/p12.webp'), name: 'Hydrating Face Serum', brand: 'CeraVe', category: 'skin-care', price: 1650, oldPrice: 1950, unit: '30 ml', reviews: 231, rating: 4.8, rx: false, tag: '' },
  { id: 30, img: asset('images/products/p7.webp'), name: 'Aloe Vera Gel', brand: 'HealthAid', category: 'skin-care', price: 380, oldPrice: 450, unit: '200 ml', reviews: 164, rating: 4.5, rx: false, tag: '' },
  { id: 31, img: asset('images/products/p2.webp'), name: 'Toothpaste Sensitive 100g', brand: 'Sensodyne', category: 'dental-care', price: 290, oldPrice: 340, unit: '100 g', reviews: 276, rating: 4.7, rx: false, tag: '' },
  { id: 32, img: asset('images/products/p7.webp'), name: 'Mouthwash Antiseptic Mint', brand: 'Listerine', category: 'dental-care', price: 340, oldPrice: 0, unit: '250 ml', reviews: 143, rating: 4.5, rx: false, tag: '' },
  { id: 33, img: asset('images/products/p8.webp'), name: 'Dental Floss Picks', brand: 'MediKit', category: 'dental-care', price: 150, oldPrice: 180, unit: '50 picks', reviews: 92, rating: 4.4, rx: false, tag: '' },
  { id: 34, img: asset('images/products/p9.webp'), name: 'Herbal Cough Syrup', brand: 'Square', category: 'herbal', price: 145, oldPrice: 170, unit: '100 ml', reviews: 187, rating: 4.4, rx: false, tag: '' },
  { id: 35, img: asset('images/products/p2.webp'), name: 'Turmeric Curcumin Capsules', brand: 'HealthAid', category: 'herbal', price: 560, oldPrice: 650, unit: '60 capsules', reviews: 118, rating: 4.5, rx: false, tag: '' },
  { id: 36, img: asset('images/products/p9.webp'), name: 'Neem Capsules', brand: 'HealthAid', category: 'herbal', price: 420, oldPrice: 0, unit: '60 capsules', reviews: 84, rating: 4.3, rx: false, tag: '' },
  { id: 37, img: asset('images/products/p8.webp'), name: 'Elastic Bandage Roll', brand: 'MediKit', category: 'surgical', price: 120, oldPrice: 150, unit: '1 roll (3 m)', reviews: 154, rating: 4.6, rx: false, tag: '' },
  { id: 38, img: asset('images/products/p8.webp'), name: 'Surgical Gloves Powder-Free', brand: 'MediKit', category: 'surgical', price: 690, oldPrice: 820, unit: '100 pieces', reviews: 208, rating: 4.7, rx: false, tag: '' },
  { id: 39, img: asset('images/products/p8.webp'), name: 'Cotton Roll Absorbent 400g', brand: 'MediKit', category: 'surgical', price: 260, oldPrice: 300, unit: '400 g', reviews: 97, rating: 4.5, rx: false, tag: '' },
  { id: 40, img: asset('images/products/p7.webp'), name: 'Floor Disinfectant 1L', brand: 'Sepnil', category: 'home-care', price: 240, oldPrice: 280, unit: '1 litre', reviews: 176, rating: 4.6, rx: false, tag: '' },
  { id: 41, img: asset('images/products/p7.webp'), name: 'Surface Disinfectant Spray', brand: 'Sepnil', category: 'home-care', price: 210, oldPrice: 0, unit: '500 ml', reviews: 129, rating: 4.5, rx: false, tag: '' },
  { id: 42, img: asset('images/products/p7.webp'), name: 'Hand Wash Refill 500ml', brand: 'Sepnil', category: 'home-care', price: 190, oldPrice: 230, unit: '500 ml', reviews: 243, rating: 4.7, rx: false, tag: '' },
  { id: 43, img: asset('images/products/p8.webp'), name: 'Antiseptic Cream 25g', brand: 'Sepnil', category: 'first-aid', price: 95, oldPrice: 120, unit: '25 g', reviews: 167, rating: 4.6, rx: false, tag: '' },
  { id: 44, img: asset('images/products/p8.webp'), name: 'Instant Cold Pack', brand: 'MediKit', category: 'first-aid', price: 180, oldPrice: 220, unit: '1 pack', reviews: 88, rating: 4.5, rx: false, tag: '' },
  { id: 45, img: asset('images/products/p9.webp'), name: 'Zinc 50mg', brand: 'HealthAid', category: 'vitamins', price: 480, oldPrice: 560, unit: '60 tablets', reviews: 132, rating: 4.5, rx: false, tag: '' },
  { id: 46, img: asset('images/products/p12.webp'), name: 'Moisturizing Body Lotion', brand: 'CeraVe', category: 'personal-care', price: 1150, oldPrice: 1350, unit: '400 ml', reviews: 208, rating: 4.6, rx: false, tag: '' },
  { id: 47, img: asset('images/products/p7.webp'), name: 'Antibacterial Soap Bar', brand: 'Sepnil', category: 'personal-care', price: 95, oldPrice: 120, unit: '100 g', reviews: 154, rating: 4.4, rx: false, tag: '' },
  { id: 48, img: asset('images/products/p6.webp'), name: 'Baby Shampoo No-Tears', brand: 'Huggies', category: 'baby-care', price: 480, oldPrice: 550, unit: '200 ml', reviews: 167, rating: 4.7, rx: false, tag: '' },
  { id: 49, img: asset('images/products/p6.webp'), name: 'Baby Rash Cream', brand: 'Huggies', category: 'baby-care', price: 390, oldPrice: 450, unit: '50 g', reviews: 121, rating: 4.6, rx: false, tag: '' },
  { id: 50, img: asset('images/products/p6.webp'), name: 'Baby Feeding Bottle 250ml', brand: 'MediKit', category: 'baby-care', price: 350, oldPrice: 420, unit: '1 piece', reviews: 98, rating: 4.5, rx: false, tag: '' },
  { id: 51, img: asset('images/products/p4.webp'), name: 'Digital Weighing Scale', brand: 'Omron', category: 'devices', price: 1850, oldPrice: 2200, unit: '1 piece', reviews: 213, rating: 4.7, rx: false, tag: '' },
  { id: 52, img: asset('images/products/p10.webp'), name: 'Electric Heating Pad', brand: 'MediKit', category: 'devices', price: 1250, oldPrice: 1450, unit: '1 piece', reviews: 87, rating: 4.5, rx: false, tag: '' },
  { id: 53, img: asset('images/products/p8.webp'), name: 'Adhesive Bandage Strips', brand: 'MediKit', category: 'first-aid', price: 140, oldPrice: 170, unit: '100 pieces', reviews: 231, rating: 4.6, rx: false, tag: '' },
  { id: 54, img: asset('images/products/p8.webp'), name: 'Burn Relief Gel', brand: 'Sepnil', category: 'first-aid', price: 160, oldPrice: 190, unit: '30 g', reviews: 76, rating: 4.4, rx: false, tag: '' },
  { id: 55, img: asset('images/products/p8.webp'), name: 'Wound Dressing Kit', brand: 'MediKit', category: 'first-aid', price: 320, oldPrice: 380, unit: '12 pieces', reviews: 64, rating: 4.5, rx: false, tag: '' },
  { id: 56, img: asset('images/products/p4.webp'), name: 'Insulin Pen Needles', brand: 'MediKit', category: 'diabetes-care', price: 850, oldPrice: 980, unit: '100 pieces', reviews: 143, rating: 4.6, rx: false, tag: '' },
  { id: 57, img: asset('images/products/p2.webp'), name: 'Sugar-Free Sweetener', brand: 'HealthAid', category: 'diabetes-care', price: 280, oldPrice: 330, unit: '300 tablets', reviews: 117, rating: 4.4, rx: false, tag: '' },
  { id: 58, img: asset('images/products/p4.webp'), name: 'Lancets Sterile', brand: 'Omron', category: 'diabetes-care', price: 450, oldPrice: 520, unit: '100 pieces', reviews: 159, rating: 4.5, rx: false, tag: '' },
  { id: 59, img: asset('images/products/p12.webp'), name: 'Vitamin C Face Serum', brand: 'CeraVe', category: 'skin-care', price: 1750, oldPrice: 2100, unit: '30 ml', reviews: 246, rating: 4.7, rx: false, tag: '' },
  { id: 60, img: asset('images/products/p12.webp'), name: 'Acne Care Gel', brand: 'HealthAid', category: 'skin-care', price: 420, oldPrice: 480, unit: '20 g', reviews: 133, rating: 4.4, rx: false, tag: '' },
  { id: 61, img: asset('images/products/p12.webp'), name: 'Lip Balm SPF 15', brand: 'Sepnil', category: 'skin-care', price: 180, oldPrice: 220, unit: '4.5 g', reviews: 88, rating: 4.5, rx: false, tag: '' },
  { id: 62, img: asset('images/products/p2.webp'), name: 'Electric Toothbrush', brand: 'MediKit', category: 'dental-care', price: 1450, oldPrice: 1750, unit: '1 piece', reviews: 174, rating: 4.6, rx: false, tag: '' },
  { id: 63, img: asset('images/products/p2.webp'), name: 'Toothpaste Whitening 120g', brand: 'Sensodyne', category: 'dental-care', price: 320, oldPrice: 380, unit: '120 g', reviews: 201, rating: 4.5, rx: false, tag: '' },
  { id: 64, img: asset('images/products/p2.webp'), name: 'Kids Toothbrush Soft', brand: 'MediKit', category: 'dental-care', price: 210, oldPrice: 260, unit: '3 pieces', reviews: 95, rating: 4.6, rx: false, tag: '' },
  { id: 65, img: asset('images/products/p9.webp'), name: 'Ashwagandha Capsules', brand: 'HealthAid', category: 'herbal', price: 620, oldPrice: 720, unit: '60 capsules', reviews: 109, rating: 4.5, rx: false, tag: '' },
  { id: 66, img: asset('images/products/p9.webp'), name: 'Moringa Powder 200g', brand: 'HealthAid', category: 'herbal', price: 340, oldPrice: 400, unit: '200 g', reviews: 73, rating: 4.4, rx: false, tag: '' },
  { id: 67, img: asset('images/products/p9.webp'), name: 'Herbal Hair Oil', brand: 'Square', category: 'herbal', price: 260, oldPrice: 300, unit: '200 ml', reviews: 91, rating: 4.3, rx: false, tag: '' },
  { id: 68, img: asset('images/products/p8.webp'), name: 'Face Mask 3-Ply', brand: 'MediKit', category: 'surgical', price: 250, oldPrice: 320, unit: '50 pieces', reviews: 342, rating: 4.6, rx: false, tag: '' },
  { id: 69, img: asset('images/products/p8.webp'), name: 'Gauze Bandage Sterile', brand: 'MediKit', category: 'surgical', price: 180, oldPrice: 210, unit: '10 pieces', reviews: 128, rating: 4.5, rx: false, tag: '' },
  { id: 70, img: asset('images/products/p8.webp'), name: 'Surgical Tape', brand: 'MediKit', category: 'surgical', price: 90, oldPrice: 110, unit: '2 rolls', reviews: 84, rating: 4.4, rx: false, tag: '' },
  { id: 71, img: asset('images/products/p7.webp'), name: 'Mosquito Repellent Spray', brand: 'Sepnil', category: 'home-care', price: 220, oldPrice: 260, unit: '100 ml', reviews: 147, rating: 4.5, rx: false, tag: '' },
  { id: 72, img: asset('images/products/p7.webp'), name: 'Dish Wash Liquid 500ml', brand: 'Sepnil', category: 'home-care', price: 160, oldPrice: 190, unit: '500 ml', reviews: 189, rating: 4.6, rx: false, tag: '' },
  { id: 73, img: asset('images/products/p7.webp'), name: 'Air Freshener Gel', brand: 'Sepnil', category: 'home-care', price: 240, oldPrice: 280, unit: '180 g', reviews: 102, rating: 4.4, rx: false, tag: '' },
]

// ---- Extra demo data (functionality inspired by BD online pharmacies) ----
export const services = [
  { id: 'order', title: 'Order Medicine', desc: 'Search 5,000+ genuine medicines and order in minutes.', icon: 'pill' },
  { id: 'upload', title: 'Upload Prescription', desc: 'Send a photo of your prescription, our pharmacists handle the rest.', icon: 'upload' },
  { id: 'doctor', title: 'Doctor Consultation', desc: 'Book chamber or video visits with verified doctors, fees shown upfront.', icon: 'doctor' },
  { id: 'lab', title: 'Lab Tests', desc: 'Compare prices across partner labs, sample collected from home.', icon: 'lab' },
]

export const concerns = [
  { id: 'fever', name: 'Fever & Flu' },
  { id: 'diabetes', name: 'Diabetes Care' },
  { id: 'heart', name: 'Heart Health' },
  { id: 'skin', name: 'Skin Care' },
  { id: 'gastric', name: 'Gastric & Digestion' },
  { id: 'baby', name: 'Mom & Baby' },
]

export const productConcerns = {
  1: ['fever'], 2: ['fever'], 3: ['gastric'], 4: ['fever'], 5: ['fever'],
  6: ['baby'], 7: ['skin'], 8: ['fever'], 9: ['heart'], 10: ['heart'],
  11: ['fever'], 12: ['skin'],
  13: ['fever'], 14: ['heart'], 16: ['heart'], 22: ['baby'], 23: ['baby'],
  26: ['diabetes'], 27: ['diabetes'], 28: ['diabetes'], 29: ['skin'],
  30: ['skin'], 34: ['fever'],
}

export const collections = [
  { id: 'dengue', title: 'Dengue Season', desc: 'Test early, rehydrate, and see a physician if the fever climbs.', items: 8 },
  { id: 'heart', title: 'Heart Health Essentials', desc: 'Make a little room for heart health.', items: 5 },
  { id: 'everyday', title: 'Everyday Pharmacy', desc: 'The cabinet staples, at honest prices.', items: 10 },
  { id: 'baby', title: 'Baby Care', desc: 'Gentle, safe and trusted care for your little one.', items: 7 },
]

export const doctors = [
  { id: 1, img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&auto=format&fit=crop', name: 'Dr. Farhana Ahmed', speciality: 'Cardiology', hospital: 'United Hospital, Dhaka', fee: 1200, mode: 'Video + Chamber', rating: 4.9 },
  { id: 2, img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&auto=format&fit=crop', name: 'Dr. Tanvir Hasan', speciality: 'Medicine', hospital: 'Square Hospital, Dhaka', fee: 800, mode: 'Video', rating: 4.8 },
  { id: 3, img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80&auto=format&fit=crop', name: 'Dr. Nusrat Jahan', speciality: 'Dermatology', hospital: 'Popular Diagnostics, Dhanmondi', fee: 1000, mode: 'Chamber', rating: 4.9 },
  { id: 4, img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80&auto=format&fit=crop', name: 'Dr. Arif Chowdhury', speciality: 'Paediatrics', hospital: 'Evercare Hospital, Dhaka', fee: 900, mode: 'Video + Chamber', rating: 4.7 },
]

export const labTests = [
  { id: 1, name: 'CBC (Complete Blood Count)', labs: 'from 3 labs', price: 400, oldPrice: 550 },
  { id: 2, name: 'Dengue NS1 Antigen', labs: 'from 4 labs', price: 300, oldPrice: 500 },
  { id: 3, name: 'HbA1c (Diabetes)', labs: 'from 3 labs', price: 650, oldPrice: 850 },
  { id: 4, name: 'Lipid Profile', labs: 'from 5 labs', price: 900, oldPrice: 1200 },
  { id: 5, name: 'Vitamin D Total', labs: 'from 2 labs', price: 2800, oldPrice: 3500 },
  { id: 6, name: 'TSH (Thyroid)', labs: 'from 4 labs', price: 550, oldPrice: 700 },
]

export const faqs = [
  { q: 'How do I order medicine online?', a: 'Search by brand name, generic name or manufacturer, add items to your cart, and upload a photo of your prescription at checkout if any item needs one. Our pharmacist team reviews it and your order is dispatched.' },
  { q: 'Do I need a prescription for every medicine?', a: 'Only prescription-only (Rx) medicines need a valid prescription. OTC products, supplements, devices and personal care items can be ordered directly.' },
  { q: 'How fast is delivery?', a: 'Inside Dhaka, orders placed before 3 PM are delivered the same day. Other districts usually take 1 to 3 business days.' },
  { q: 'Are the medicines genuine?', a: 'Yes. We source directly from licensed pharmaceutical companies and authorised distributors, and every order is checked by a licensed pharmacist before dispatch.' },
  { q: 'What payment options do you accept?', a: 'bKash, Nagad, debit and credit cards, and cash on delivery.' },
]
