
/**
 * CENTRALIZED DEVELOPER CONFIGURATION
 * Easily update WhatsApp number, Google Apps Script URL, or toggle direct PDF brochure links.
 */
const SITE_CONFIG = {
	companyName: 'Star Ocean Exim',
	whatsappNumber: '919638713997',
	phoneDisplay: '+91 96387 13997',
	location: 'Jamnagar, Gujarat, India',
	// Paste your deployed Google Apps Script Web App URL here when ready for live sheet logging:
	googleScriptUrl: '',
	// Set to true once you upload real PDFs to /brochures/ to open PDFs directly on "View Details":
	useDirectPdfLinks: false,
};

/**
 * PRODUCT CATALOGUE DATA (10 Dehydrated Vegetable Products)
 */
const PRODUCTS = [
	{
		id: 'dehydrated-onion',
		name: 'Dehydrated Onion',
		hsCode: '07122000',
		origin: 'Gujarat, India',
		moisture: 'Max 5% – 6%',
		meshSize: '80–100 Mesh (Powder) / 8–15 mm (Flakes)',
		shelfLife: '18–24 Months (Cool, Dry Storage)',
		packaging: '10kg, 20kg, 25kg, 50kg PP/LDPE Lined Bags & Cartons',
		forms: ['POWDER', 'FLAKES', 'SLICES'],
		description: 'Pungent, highly aromatic dehydrated Indian onion available in fine powder, toasted/natural flakes, and sliced cuts.',
		pdfUrl: '/brochures/dehydrated-onion-spec.pdf',
		colors: { main: '#D97719', light: '#F4A949', dark: '#9A4809', flake: '#FDE68A' },
	},
	{
		id: 'dehydrated-garlic',
		name: 'Dehydrated Garlic',
		hsCode: '07129020',
		origin: 'Gujarat, India',
		moisture: 'Max 6%',
		meshSize: '80–100 Mesh (Powder) / 40–80 Mesh (Granules)',
		shelfLife: '18–24 Months (Cool, Dry Storage)',
		packaging: '10kg, 20kg, 25kg, 50kg Heat-Sealed Liners & Cartons',
		forms: ['POWDER', 'FLAKES', 'SLICES'],
		description: 'Robust and rich Indian garlic processed into fine powder, minced granules, crisp flakes, and sliced forms.',
		pdfUrl: '/brochures/dehydrated-garlic-spec.pdf',
		colors: { main: '#C4681C', light: '#E3974F', dark: '#7F3B0B', flake: '#FCD9A8' },
	},
	{
		id: 'dehydrated-potato',
		name: 'Dehydrated Potato',
		hsCode: '07129040',
		origin: 'Gujarat, India',
		moisture: 'Max 7%',
		meshSize: '60–80 Mesh (Powder) / 6–10 mm (Dices/Flakes)',
		shelfLife: '18 Months (Cool, Dry Storage)',
		packaging: '20kg, 25kg Kraft Paper / PP Bags with Inner Liner',
		forms: ['POWDER', 'FLAKES', 'SLICES'],
		description: 'Premium starchy potato ingredients in versatile powder, diced flakes, and sliced formats for food manufacturing.',
		pdfUrl: '/brochures/dehydrated-potato-spec.pdf',
		colors: { main: '#D4A526', light: '#F3D267', dark: '#946E0D', flake: '#FEF3C7' },
	},
	{
		id: 'dehydrated-carrot',
		name: 'Dehydrated Carrot',
		hsCode: '07129090',
		origin: 'Gujarat, India',
		moisture: 'Max 6% – 7%',
		meshSize: '60–80 Mesh (Powder) / 3x3mm, 6x6mm (Flakes)',
		shelfLife: '18 Months (Cool, Dry Storage)',
		packaging: '10kg, 20kg, 25kg Poly-Lined Cartons & Bags',
		forms: ['POWDER', 'FLAKES', 'SLICES'],
		description: 'Vibrant orange dehydrated carrot offering natural beta-carotene, sweetness, and tender rehydration texture.',
		pdfUrl: '/brochures/dehydrated-carrot-spec.pdf',
		colors: { main: '#EA580C', light: '#FB923C', dark: '#9A3412', flake: '#FED7AA' },
	},
	{
		id: 'dehydrated-cabbage',
		name: 'Dehydrated Cabbage',
		hsCode: '07129090',
		origin: 'Gujarat, India',
		moisture: 'Max 6%',
		meshSize: '60–80 Mesh (Powder) / 10x10mm (Flakes)',
		shelfLife: '12–18 Months (Cool, Dry Storage)',
		packaging: '10kg, 15kg, 20kg Moisture-Barrier Cartons',
		forms: ['POWDER', 'FLAKES', 'SLICES'],
		description: 'Crisp green and white cabbage flakes and powder providing crunchy texture and mild savory vegetal notes.',
		pdfUrl: '/brochures/dehydrated-cabbage-spec.pdf',
		colors: { main: '#16A34A', light: '#4ADE80', dark: '#14532D', flake: '#BBF7D0' },
	},
	{
		id: 'dehydrated-green-peas',
		name: 'Dehydrated Green Peas',
		hsCode: '07131000',
		origin: 'Gujarat, India',
		moisture: 'Max 6% – 7%',
		meshSize: 'Whole / Splits / 80 Mesh Powder',
		shelfLife: '18 Months (Cool, Dry Storage)',
		packaging: '20kg, 25kg Food-Grade Lined Bags & Cartons',
		forms: ['POWDER', 'FLAKES', 'SLICES'],
		description: 'Bright green, tender rehydrating whole peas, splits, flakes, and fine plant-protein powder.',
		pdfUrl: '/brochures/dehydrated-green-peas-spec.pdf',
		colors: { main: '#15803D', light: '#34D399', dark: '#064E3B', flake: '#A7F3D0' },
	},
	{
		id: 'dehydrated-green-beans',
		name: 'Dehydrated Green Beans',
		hsCode: '07129090',
		origin: 'Gujarat, India',
		moisture: 'Max 6%',
		meshSize: '10–15 mm Cuts / Flakes / 80 Mesh Powder',
		shelfLife: '18 Months (Cool, Dry Storage)',
		packaging: '10kg, 20kg Poly-Lined Corrugated Cartons',
		forms: ['POWDER', 'FLAKES', 'SLICES'],
		description: 'Firm, fiber-rich tender green bean cuts, flakes, and nutrient-dense dehydrated powder.',
		pdfUrl: '/brochures/dehydrated-green-beans-spec.pdf',
		colors: { main: '#65A30D', light: '#A3E635', dark: '#365314', flake: '#D9F99D' },
	},
	{
		id: 'dehydrated-bell-pepper',
		name: 'Dehydrated Bell Pepper',
		hsCode: '07129090',
		origin: 'Gujarat, India',
		moisture: 'Max 6% – 7%',
		meshSize: '6x6mm, 9x9mm Flakes / 60–80 Mesh Powder',
		shelfLife: '18 Months (Cool, Dry Storage)',
		packaging: '10kg, 20kg Heat-Sealed Foil/LDPE Liners',
		forms: ['POWDER', 'FLAKES', 'SLICES'],
		description: 'Aromatic red and green capsicum flakes, dices, and colorful seasoning powders with zesty sweetness.',
		pdfUrl: '/brochures/dehydrated-bell-pepper-spec.pdf',
		colors: { main: '#DC2626', light: '#F87171', dark: '#7F1D1D', flake: '#FECACA' },
	},
	{
		id: 'dehydrated-sweet-corn',
		name: 'Dehydrated Sweet Corn',
		hsCode: '07129090',
		origin: 'Gujarat, India',
		moisture: 'Max 6% – 7%',
		meshSize: 'Whole Kernels / Coarse Meal / Fine Powder',
		shelfLife: '18 Months (Cool, Dry Storage)',
		packaging: '20kg, 25kg Poly-Lined Kraft / PP Bags',
		forms: ['POWDER', 'FLAKES', 'SLICES'],
		description: 'Sweet, golden-yellow corn kernels and meal offering natural sweetness and hearty mouthfeel.',
		pdfUrl: '/brochures/dehydrated-sweet-corn-spec.pdf',
		colors: { main: '#CA8A04', light: '#FACC15', dark: '#713F12', flake: '#FEF08A' },
	},
	{
		id: 'dehydrated-tomato',
		name: 'Dehydrated Tomato',
		hsCode: '07129090',
		origin: 'Gujarat, India',
		moisture: 'Max 5% – 6%',
		meshSize: '80–100 Mesh (Spray/Air-Dried) / Flakes & Slices',
		shelfLife: '12–18 Months (Cool, Dry Storage)',
		packaging: '10kg, 20kg High-Barrier Foil/LDPE Cartons',
		forms: ['POWDER', 'FLAKES', 'SLICES'],
		description: 'Intense tangy umami tomato powder, granules, and sun-dried style dehydrated flakes and slices.',
		pdfUrl: '/brochures/dehydrated-tomato-spec.pdf',
		colors: { main: '#B91C1C', light: '#EF4444', dark: '#7F1D1D', flake: '#FCA5A5' },
	},
];

/**
 * COMPLIANCE & EXPORT CERTIFICATIONS DATA (8 Registrations)
 */
const CERTIFICATIONS = [
	{ code: 'APEDA', status: 'Export Ready', title: 'APEDA Registration', authority: 'Agricultural and Processed Food Products Export Development Authority', desc: 'Apex Indian government statutory body overseeing agricultural export standards, monitoring, and international trade development.' },
	{ code: 'FSSAI', status: 'Export Ready', title: 'FSSAI Export Certificate', authority: 'Food Safety and Standards Authority of India', desc: 'Statutory compliance validating food hygiene, safety parameters, handling cleanliness, and facility operational protocols.' },
	{ code: 'GST', status: 'Verified', title: 'GST Registration', authority: 'Goods and Services Tax, Government of India', desc: 'Active national taxation and export registration enabling seamless duty draw-back, LUT filing, and legal export invoicing.' },
	{ code: 'SPICE BOARD', status: 'Compliant', title: 'Spices Board Registration', authority: 'Spices Board India, Ministry of Commerce & Industry', desc: 'Regulatory mandate ensuring export quality conformity for dehydrated garlic, onion, and culinary spice derivatives.' },
	{ code: 'HALAL', status: 'Specification Ready', title: 'Halal Compliance Framework', authority: 'Recognized Halal Certification Bodies', desc: 'Adherence to Halal dietary and handling principles critical for exports to Southeast Asian and Middle Eastern partners.' },
	{ code: 'IEC', status: 'Active', title: 'Import Export Code (IEC)', authority: 'Directorate General of Foreign Trade (DGFT)', desc: 'Permanent official business identification key issued by the Ministry of Commerce for conducting international export transactions.' },
	{ code: 'PAN', status: 'Registered', title: 'PAN Registration', authority: 'Income Tax Department, Government of India', desc: 'Permanent Account Number establishing statutory financial identity and transparent banking protocols for foreign remittance.' },
	{ code: 'MSME', status: 'Registered', title: 'MSME Udyam Registration', authority: 'Ministry of Micro, Small and Medium Enterprises', desc: 'Official enterprise recognition under Government of India promoting manufacturing and merchant export capabilities.' },
];

/**
 * Helper: Generate Custom SVG Dehydrated Mound Illustration
 */
function createProductMoundSVG(product) {
	const { main, light, dark, flake } = product.colors;
	const gradId = `moundGrad-${product.id}`;
	return `
        <svg viewBox="0 0 280 140" class="w-full h-36 mx-auto" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id="${gradId}" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stop-color="${light}"/>
              <stop offset="55%" stop-color="${main}"/>
              <stop offset="100%" stop-color="${dark}"/>
            </radialGradient>
          </defs>
          <!-- Concentric Elliptical Platform -->
          <ellipse cx="140" cy="110" rx="95" ry="18" fill="none" stroke="#E6B33D" stroke-opacity="0.22" stroke-width="1"/>
          <ellipse cx="140" cy="110" rx="68" ry="12" fill="#050E1B" fill-opacity="0.65"/>
          <!-- Dehydrated Powder/Flake Mound -->
          <path d="M62 108 Q85 45 140 30 Q195 45 218 108 Q140 124 62 108 Z" fill="url(#${gradId})"/>
          <!-- Realistic Flake Highlights -->
          <g fill="${flake}" fill-opacity="0.72">
            <polygon points="122,52 132,47 135,55 125,58"/>
            <polygon points="150,48 160,52 155,59 147,55"/>
            <polygon points="104,76 115,72 118,80 108,82"/>
            <polygon points="136,70 148,68 150,76 138,78"/>
            <polygon points="168,78 179,74 182,83 171,85"/>
            <polygon points="90,94 102,91 104,98 92,100"/>
            <polygon points="125,92 136,89 138,97 127,99"/>
            <polygon points="158,95 169,92 172,100 160,101"/>
            <polygon points="186,96 196,94 198,101 188,102"/>
          </g>
        </svg>
      `;
}

/**
 * Helper: Build WhatsApp Click-to-Chat URL
 */
function buildWhatsAppUrl(message) {
	return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Render Products Grid
 */
let activeFilter = 'all';

function renderProducts(filter = 'all') {
	activeFilter = filter;
	const grid = document.getElementById('productsGrid');
	const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.forms.includes(filter));

	grid.innerHTML = filtered.map(product => {
		const waMsg = `Hello ${SITE_CONFIG.companyName}, I would like to request a quote for ${product.name} (${filter === 'all' ? 'Powder / Flakes / Slices' : filter}). Please share pricing and specifications.`;
		const waHref = buildWhatsAppUrl(waMsg);

		return `
          <article class="bg-white rounded-2xl border border-ivory-border overflow-hidden shadow-card flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
            <!-- Top Dark Navy Graphic Showcase -->
            <div class="bg-[#0B1B32] p-4 relative flex flex-col justify-between min-h-[215px]">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-1 rounded-md bg-navy-800/90 border border-gold-400/35 text-gold-300 text-[10px] font-bold tracking-wider uppercase">
                  Export Grade
                </span>
                <span class="text-[10px] text-slate-400 font-mono">HS ${product.hsCode}</span>
              </div>

              <div class="my-1">${createProductMoundSVG(product)}</div>

              <div class="flex items-center justify-center gap-2">
                ${product.forms.map(f => `
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase border ${filter === f ? 'bg-gold-400 text-navy-950 border-gold-400' : 'bg-navy-900/80 text-slate-300 border-navy-600'}">
                    ${f}
                  </span>
                `).join('')}
              </div>
            </div>

            <!-- Bottom White Body -->
            <div class="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div class="flex flex-wrap gap-1.5 mb-3">
                  ${product.forms.map(f => `
                    <span class="px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase border ${filter === f ? 'bg-gold-100 text-gold-600 border-gold-400' : 'bg-ivory-50 text-slate-500 border-ivory-border'}">
                      ${f}
                    </span>
                  `).join('')}
                </div>
                <h3 class="font-serif text-xl font-bold text-navy-900">${product.name}</h3>
                <p class="mt-2 text-sm text-slate-600 leading-relaxed">${product.description}</p>
              </div>

              <div class="mt-6 space-y-2.5">
                <button type="button" onclick="openSpecModal('${product.id}')" class="w-full py-2.5 rounded-xl border border-gold-400 text-gold-600 hover:bg-gold-100/70 font-bold text-sm transition">
                  View Details
                </button>
                <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn-gold w-full py-2.5 rounded-xl font-bold text-sm inline-flex items-center justify-center shadow-gold">
                  Request Quote
                </a>
              </div>
            </div>
          </article>
        `;
	}).join('');
}

/**
 * Render Certifications Grid
 */
function renderCertifications() {
	const grid = document.getElementById('certificationsGrid');
	grid.innerHTML = CERTIFICATIONS.map((cert, idx) => `
        <div class="bg-white rounded-2xl border border-ivory-border p-5 sm:p-6 shadow-card flex flex-col justify-between hover:border-gold-400/60 transition">
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-ivory-100 border border-ivory-border text-[11px] font-bold text-navy-900">
                🏛️ ${cert.code}
              </span>
              <span class="px-2.5 py-1 rounded-full bg-[#E7F7EE] text-[#15803D] text-[10px] font-bold">
                ${cert.status}
              </span>
            </div>
            <h3 class="mt-4 font-serif text-lg font-bold text-navy-900">${cert.title}</h3>
            <div class="mt-1 text-xs font-semibold text-gold-600 leading-snug">${cert.authority}</div>
            <p class="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">${cert.desc}</p>
          </div>
          <button type="button" onclick="openCertModal(${idx})" class="mt-5 pt-3.5 border-t border-ivory-border w-full text-left flex items-center justify-between text-xs font-semibold text-slate-500 hover:text-gold-600 transition">
            <span>Document on File</span>
            <span class="underline">Click to Preview →</span>
          </button>
        </div>
      `).join('');
}

/**
 * Product Technical Specification Sheet Modal
 */
function openSpecModal(productId) {
	const product = PRODUCTS.find(p => p.id === productId);
	if (!product) return;

	if (SITE_CONFIG.useDirectPdfLinks && product.pdfUrl) {
		window.open(product.pdfUrl, '_blank', 'noopener,noreferrer');
		return;
	}

	const waHref = buildWhatsAppUrl(`Hello ${SITE_CONFIG.companyName}, I reviewed the technical specification sheet for ${product.name} (HS ${product.hsCode}) and would like a quotation.`);
	const modal = document.getElementById('specModal');
	const content = document.getElementById('specModalContent');

	content.innerHTML = `
        <div class="bg-navy-900 text-white p-6 flex items-start justify-between gap-4">
          <div>
            <div class="text-[10px] font-bold tracking-[0.18em] text-gold-400 uppercase">Technical Specification Sheet</div>
            <h3 class="mt-1 font-serif text-2xl font-bold">${product.name}</h3>
            <div class="mt-1 text-xs text-slate-300">Star Ocean Exim • Jamnagar, Gujarat, India</div>
          </div>
          <button type="button" onclick="closeSpecModal()" class="no-print p-2 rounded-lg bg-navy-800 text-slate-300 hover:text-white" aria-label="Close modal">✕</button>
        </div>
        <div class="p-6 space-y-5">
          <p class="text-sm text-slate-600 leading-relaxed">${product.description}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div class="p-3.5 rounded-xl bg-ivory-50 border border-ivory-border"><div class="text-[10px] font-bold uppercase text-slate-400">HS Code</div><div class="font-bold text-navy-900 mt-0.5">${product.hsCode}</div></div>
            <div class="p-3.5 rounded-xl bg-ivory-50 border border-ivory-border"><div class="text-[10px] font-bold uppercase text-slate-400">Origin</div><div class="font-bold text-navy-900 mt-0.5">${product.origin}</div></div>
            <div class="p-3.5 rounded-xl bg-ivory-50 border border-ivory-border"><div class="text-[10px] font-bold uppercase text-slate-400">Moisture Content</div><div class="font-bold text-navy-900 mt-0.5">${product.moisture}</div></div>
            <div class="p-3.5 rounded-xl bg-ivory-50 border border-ivory-border"><div class="text-[10px] font-bold uppercase text-slate-400">Shelf Life</div><div class="font-bold text-navy-900 mt-0.5">${product.shelfLife}</div></div>
            <div class="p-3.5 rounded-xl bg-ivory-50 border border-ivory-border sm:col-span-2"><div class="text-[10px] font-bold uppercase text-slate-400">Granulation / Mesh Size</div><div class="font-bold text-navy-900 mt-0.5">${product.meshSize}</div></div>
            <div class="p-3.5 rounded-xl bg-ivory-50 border border-ivory-border sm:col-span-2"><div class="text-[10px] font-bold uppercase text-slate-400">Export Packaging</div><div class="font-bold text-navy-900 mt-0.5">${product.packaging}</div></div>
            <div class="p-3.5 rounded-xl bg-ivory-50 border border-ivory-border sm:col-span-2"><div class="text-[10px] font-bold uppercase text-slate-400">Available Forms</div><div class="font-bold text-navy-900 mt-0.5">${product.forms.join(' • ')}</div></div>
          </div>

          <div class="no-print pt-3 flex flex-col sm:flex-row gap-3">
            <button type="button" onclick="window.print()" class="flex-1 py-3 rounded-xl border border-navy-900 text-navy-900 hover:bg-ivory-100 font-bold text-sm transition">
              🖨️ Print / Save Spec PDF
            </button>
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn-gold flex-1 py-3 rounded-xl font-bold text-sm text-center shadow-gold">
              💬 Request Quote on WhatsApp
            </a>
          </div>
        </div>
      `;

	modal.classList.remove('hidden');
	modal.classList.add('flex');
}

function closeSpecModal() {
	const modal = document.getElementById('specModal');
	modal.classList.add('hidden');
	modal.classList.remove('flex');
}

/**
 * Compliance Watermarked Verification Preview Modal
 */
function openCertModal(index) {
	const cert = CERTIFICATIONS[index];
	if (!cert) return;

	const modal = document.getElementById('certModal');
	const content = document.getElementById('certModalContent');

	content.innerHTML = `
        <div class="bg-navy-900 text-white p-5 flex items-center justify-between">
          <div>
            <div class="text-[10px] font-bold tracking-[0.16em] text-gold-400 uppercase">Compliance Verification Preview</div>
            <h3 class="font-serif text-xl font-bold mt-0.5">${cert.title}</h3>
          </div>
          <button type="button" onclick="closeCertModal()" class="p-2 rounded-lg bg-navy-800 text-slate-300 hover:text-white" aria-label="Close modal">✕</button>
        </div>
        <div class="p-6">
          <div class="relative rounded-xl border-2 border-dashed border-gold-400/50 bg-ivory-50 p-6 text-center overflow-hidden">
            <div class="pointer-events-none select-none absolute inset-0 flex items-center justify-center -rotate-12 opacity-10 font-serif text-3xl font-extrabold text-navy-900">
              FOR VERIFICATION ONLY
            </div>
            <span class="inline-block px-3 py-1 rounded-full bg-[#E7F7EE] text-[#15803D] text-xs font-bold mb-3">${cert.status}</span>
            <div class="font-serif text-lg font-bold text-navy-900">${SITE_CONFIG.companyName}</div>
            <div class="text-xs font-semibold text-gold-600 mt-1">${cert.authority}</div>
            <p class="mt-3 text-xs text-slate-600 leading-relaxed">${cert.desc}</p>
            <div class="mt-4 pt-3 border-t border-ivory-border text-[11px] text-slate-500">
              Official signed copy is shared directly with verified international buyers upon formal inquiry.
            </div>
          </div>
          <div class="mt-5 flex gap-3">
            <button type="button" onclick="requestCertInForm('${cert.title}')" class="btn-gold flex-1 py-3 rounded-xl font-bold text-sm shadow-gold">
              Request Official Copy →
            </button>
          </div>
        </div>
      `;

	modal.classList.remove('hidden');
	modal.classList.add('flex');
}

function closeCertModal() {
	const modal = document.getElementById('certModal');
	modal.classList.add('hidden');
	modal.classList.remove('flex');
}

function requestCertInForm(certTitle) {
	closeCertModal();
	const remarks = document.getElementById('inqRemarks');
	remarks.value = `Please share official verification documents for: ${certTitle}.`;
	document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth' });
	remarks.focus();
}

/**
 * Show Toast Notification
 */
function showToast(msg) {
	const toast = document.getElementById('toast');
	toast.textContent = msg;
	toast.classList.remove('hidden');
	setTimeout(() => toast.classList.add('hidden'), 2600);
}

/**
 * Initialize Interactive Controls on DOM Ready
 */
document.addEventListener('DOMContentLoaded', () => {
	// Populate Product Select Dropdown in Inquiry Form
	const productSelect = document.getElementById('inqProduct');
	PRODUCTS.forEach(p => {
		const opt = document.createElement('option');
		opt.value = p.name;
		opt.textContent = p.name;
		productSelect.appendChild(opt);
	});

	// Render Products & Certifications
	renderProducts('all');
	renderCertifications();

	// Product Filter Pills
	document.querySelectorAll('.filter-pill').forEach(btn => {
		btn.addEventListener('click', () => {
			document.querySelectorAll('.filter-pill').forEach(b => {
				b.className = 'filter-pill px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-white text-navy-900 border border-ivory-border hover:border-gold-400 transition';
			});
			btn.className = 'filter-pill px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-navy-900 text-white shadow-sm transition';
			renderProducts(btn.dataset.filter);
		});
	});

	// About Us Tabs (Mission / Vision / Approach)
	document.querySelectorAll('.about-tab').forEach(tab => {
		tab.addEventListener('click', () => {
			document.querySelectorAll('.about-tab').forEach(t => {
				t.classList.remove('border-gold-400', 'text-gold-300', 'bg-navy-800/60');
				t.classList.add('border-transparent', 'text-slate-400');
			});
			tab.classList.add('border-gold-400', 'text-gold-300', 'bg-navy-800/60');
			tab.classList.remove('border-transparent', 'text-slate-400');

			document.querySelectorAll('.about-panel').forEach(p => p.classList.add('hidden'));
			document.getElementById(`tab-${tab.dataset.tab}`).classList.remove('hidden');
		});
	});

	// Mobile Drawer Controls
	const drawer = document.getElementById('mobileDrawer');
	const openDrawer = () => drawer.classList.remove('hidden');
	const closeDrawer = () => drawer.classList.add('hidden');
	document.getElementById('openDrawerBtn').addEventListener('click', openDrawer);
	document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
	document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);
	document.querySelectorAll('.drawer-link').forEach(link => link.addEventListener('click', closeDrawer));

	// Compliance Banner CTA
	document.getElementById('requestComplianceBtn').addEventListener('click', () => {
		const remarks = document.getElementById('inqRemarks');
		remarks.value = 'Requesting official compliance & export registration documents (APEDA, FSSAI, IEC, GST, Spices Board, Halal) for import license verification.';
		document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth' });
		remarks.focus();
	});

	// Close Modals on Backdrop Click
	document.getElementById('specModal').addEventListener('click', (e) => {
		if (e.target.id === 'specModal') closeSpecModal();
	});
	document.getElementById('certModal').addEventListener('click', (e) => {
		if (e.target.id === 'certModal') closeCertModal();
	});

	// Inquiry Form Submission
	let lastSummaryText = '';
	const form = document.getElementById('inquiryForm');
	const formError = document.getElementById('formError');
	const formSuccess = document.getElementById('formSuccess');

	form.addEventListener('submit', async (e) => {
		e.preventDefault();
		formError.classList.add('hidden');

		// Honeypot check
		if (form.querySelector('[name="website_url"]').value) return;

		const product = document.getElementById('inqProduct').value.trim();
		const productForm = document.getElementById('inqForm').value.trim();
		const qty = document.getElementById('inqQty').value.trim();
		const unit = document.getElementById('inqUnit').value.trim();
		const country = document.getElementById('inqCountry').value.trim();
		const port = document.getElementById('inqPort').value.trim();
		const email = document.getElementById('inqEmail').value.trim();
		const phone = document.getElementById('inqPhone').value.trim();
		const remarks = document.getElementById('inqRemarks').value.trim();

		if (!product || !qty || !country || !port || !email || !remarks) {
			formError.textContent = 'Please fill in all required fields marked with (*).';
			formError.classList.remove('hidden');
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			formError.textContent = 'Please enter a valid business email address.';
			formError.classList.remove('hidden');
			return;
		}

		lastSummaryText = [
			`*New Export Inquiry — ${SITE_CONFIG.companyName}*`,
			`Product: ${product} (${productForm})`,
			`Quantity: ${qty} ${unit}`,
			`Destination: ${port}, ${country}`,
			`Business Email: ${email}`,
			phone ? `Phone / WhatsApp: ${phone}` : null,
			`Remarks: ${remarks}`,
		].filter(Boolean).join('\n');

		// Optional: Post to Google Apps Script if configured
		if (SITE_CONFIG.googleScriptUrl) {
			try {
				await fetch(SITE_CONFIG.googleScriptUrl, {
					method: 'POST',
					mode: 'no-cors',
					headers: { 'Content-Type': 'text/plain' },
					body: JSON.stringify({ product, productForm, qty, unit, country, port, email, phone, remarks }),
				});
			} catch (err) {
				console.error('Google Sheets submission error:', err);
			}
		}

		document.getElementById('successWaLink').href = buildWhatsAppUrl(lastSummaryText);
		formSuccess.classList.remove('hidden');
		formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
	});

	// Copy Summary Button (iFrame-safe execCommand)
	document.getElementById('copySummaryBtn').addEventListener('click', () => {
		if (!lastSummaryText) return;
		const temp = document.createElement('textarea');
		temp.value = lastSummaryText;
		temp.style.position = 'fixed';
		temp.style.opacity = '0';
		document.body.appendChild(temp);
		temp.select();
		try {
			document.execCommand('copy');
			showToast('Inquiry summary copied to clipboard!');
		} catch (err) {
			showToast('Unable to copy automatically.');
		}
		document.body.removeChild(temp);
	});
});


tailwind.config = {
			theme: {
				extend: {
					colors: {
						navy: {
							950: '#050E1B',
							900: '#071324',
							800: '#0D1E36',
							700: '#132947',
							600: '#1B375E',
						},
						ivory: {
							50: '#FBF9F5',
							100: '#F9F6F0',
							200: '#EFE9DC',
							border: '#E8E1D3',
						},
						gold: {
							100: '#FEF7E6',
							300: '#F3C856',
							400: '#E6B33D',
							500: '#D49E2A',
							600: '#B3801A',
						},
					},
					fontFamily: {
						serif: ['Cinzel', 'Georgia', 'serif'],
						editorial: ['"Playfair Display"', 'Georgia', 'serif'],
						sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
					},
					boxShadow: {
						card: '0 8px 30px -12px rgba(7, 19, 36, 0.08)',
						gold: '0 8px 24px -6px rgba(212, 158, 42, 0.45)',
					},
				},
			},
		};

		console.log("RAHIL!!!!");
		console.log("RK!!!!");



