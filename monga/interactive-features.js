/**
 * interactive-features.js
 * Extends AARYA luxury store with interactive dialogs and handlers for placeholder links:
 * - Policies & Legal modal (Shipping, Returns & Exchanges, Privacy Policy, Terms of Service)
 * - Interactive Contact Us modal with instant feedback
 * - Digital Gift Card purchase / custom denomination modal with cart integration
 * - Web Share API & clipboard copy helper
 * - Auto-binds to all footer and relevant placeholder elements
 */

(function () {
    'use strict';

    // Policy Content Data
    const POLICY_DATA = {
        shipping: {
            title: 'Shipping Policy',
            icon: 'local_shipping',
            content: `
                <div class="space-y-4">
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">Domestic Delivery (India)</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">We offer complimentary insured express shipping on all orders across India. Orders are handcrafted and dispatched within 24–48 hours. Estimated transit time is 3–5 business days depending on location.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">Tracking & Packaging</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">Every AARYA tote is housed in a bespoke dust bag and recyclable luxury rigid box. Tracking notifications with real-time SMS & email links are generated as soon as your parcel is with our courier partner.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">International Shipping</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">Worldwide express shipping is available via DHL/FedEx (7–10 business days). Customs duties or local taxes may apply at destination.</p>
                    </div>
                </div>
            `
        },
        returns: {
            title: 'Returns & Exchanges',
            icon: 'published_with_changes',
            content: `
                <div class="space-y-4">
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">7-Day Complimentary Exchange Window</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">We take utmost pride in our craftsmanship. If you are not completely enchanted with your purchase, you may request an exchange or store credit within 7 calendar days of delivery.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">Condition for Returns</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">Items must remain unworn, unaltered, with original security tags attached, and in their authentic packaging. Custom monogrammed items are non-exchangeable.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">Doorstep Reverse Pickup</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">Our concierge team arranges a hassle-free reverse pickup from your address upon request initiation.</p>
                    </div>
                </div>
            `
        },
        privacy: {
            title: 'Privacy Policy',
            icon: 'lock',
            content: `
                <div class="space-y-4">
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">Data Protection & Privacy</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">AARYA Studio values your privacy. We collect minimal personal information solely to process orders, enhance user experience, and communicate shipping updates.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">Payment Security</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">We never store your card details, UPI pins, or CVV. All transactions are securely routed through PCI-DSS Level 1 compliant payment gateways.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">No Third-Party Resale</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">Your personal data is never rented, monetized, or shared with external advertising syndicates.</p>
                    </div>
                </div>
            `
        },
        terms: {
            title: 'Terms of Service',
            icon: 'gavel',
            content: `
                <div class="space-y-4">
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">Authenticity & Artisan Handcraft</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">Due to the artisanal hand-loomed and natural vegetable-dyed nature of our premium materials, subtle variations in texture and weave are intentional marks of uniqueness.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">Intellectual Property</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">All designs, imagery, typography, and brand identifiers are the exclusive property of AARYA Studio.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-sm text-primary uppercase tracking-wider mb-1">Governing Law</h4>
                        <p class="text-xs leading-relaxed text-on-surface-variant">Any transactions and disputes are subject to the exclusive jurisdiction of the courts of Mumbai, India.</p>
                    </div>
                </div>
            `
        }
    };

    // Inject HTML Templates for Modals into DOM
    function injectModalTemplates() {
        if (document.getElementById('aarya-interactive-modals')) return;
        const modalContainer = document.createElement('div');
        modalContainer.id = 'aarya-interactive-modals';
        modalContainer.innerHTML = `
            <!-- Policy Modal -->
            <div id="modal-policy" class="fixed inset-0 z-[120] hidden items-center justify-center p-4">
                <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" onclick="AaryaModals.closePolicy()"></div>
                <div class="relative bg-surface border border-outline-variant/30 w-full max-w-2xl rounded-2xl shadow-2xl p-6 sm:p-8 z-10 max-h-[90vh] flex flex-col animate-fade-in text-on-surface">
                    <button onclick="AaryaModals.closePolicy()" class="absolute top-5 right-5 p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-variant/40 transition-all">
                        <span class="material-symbols-outlined text-lg">close</span>
                    </button>
                    
                    <div class="flex items-center gap-3 mb-6 border-b border-surface-variant pb-4">
                        <span id="policy-icon" class="material-symbols-outlined text-primary text-2xl">local_shipping</span>
                        <h3 id="policy-title" class="font-display-lg text-2xl text-primary font-bold">Policy</h3>
                    </div>

                    <!-- Policy Tabs -->
                    <div class="flex gap-2 border-b border-surface-variant/50 pb-3 mb-6 overflow-x-auto text-xs font-label-caps uppercase tracking-wider scrollbar-none">
                        <button onclick="AaryaModals.openPolicy('shipping')" id="tab-shipping" class="px-3 py-1.5 rounded-lg border border-transparent transition-all policy-tab-btn">Shipping</button>
                        <button onclick="AaryaModals.openPolicy('returns')" id="tab-returns" class="px-3 py-1.5 rounded-lg border border-transparent transition-all policy-tab-btn">Returns & Exchange</button>
                        <button onclick="AaryaModals.openPolicy('privacy')" id="tab-privacy" class="px-3 py-1.5 rounded-lg border border-transparent transition-all policy-tab-btn">Privacy Policy</button>
                        <button onclick="AaryaModals.openPolicy('terms')" id="tab-terms" class="px-3 py-1.5 rounded-lg border border-transparent transition-all policy-tab-btn">Terms</button>
                    </div>

                    <!-- Policy Body -->
                    <div id="policy-content" class="overflow-y-auto pr-2 space-y-4 flex-1 text-on-surface font-body-md"></div>

                    <div class="mt-6 pt-4 border-t border-surface-variant flex justify-end">
                        <button onclick="AaryaModals.closePolicy()" class="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-caps text-xs uppercase tracking-widest hover:bg-inverse-surface transition-colors">
                            Close
                        </button>
                    </div>
                </div>
            </div>

            <!-- Contact Us Modal -->
            <div id="modal-contact" class="fixed inset-0 z-[120] hidden items-center justify-center p-4">
                <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" onclick="AaryaModals.closeContact()"></div>
                <div class="relative bg-surface border border-outline-variant/30 w-full max-w-lg rounded-2xl shadow-2xl p-6 sm:p-8 z-10 max-h-[92vh] overflow-y-auto animate-fade-in text-on-surface">
                    <button onclick="AaryaModals.closeContact()" class="absolute top-5 right-5 p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-variant/40 transition-all">
                        <span class="material-symbols-outlined text-lg">close</span>
                    </button>
                    
                    <div class="text-center mb-6">
                        <span class="material-symbols-outlined text-primary text-3xl mb-1">contact_support</span>
                        <h3 class="font-display-lg text-2xl text-primary font-bold">Contact Concierge</h3>
                        <p class="text-xs text-on-surface-variant mt-1">Our customer experience team responds within 24 hours.</p>
                    </div>

                    <form id="aarya-contact-form" onsubmit="AaryaModals.handleContactSubmit(event)" class="space-y-4">
                        <div>
                            <label class="block text-xs font-label-caps uppercase tracking-wider text-on-surface mb-1">Your Full Name</label>
                            <input type="text" required placeholder="e.g. Priya Sharma" class="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-xs text-on-surface focus:outline-none focus:border-primary">
                        </div>
                        <div>
                            <label class="block text-xs font-label-caps uppercase tracking-wider text-on-surface mb-1">Email Address</label>
                            <input type="email" required placeholder="priya@example.com" class="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-xs text-on-surface focus:outline-none focus:border-primary">
                        </div>
                        <div>
                            <label class="block text-xs font-label-caps uppercase tracking-wider text-on-surface mb-1">Subject / Order Reference (Optional)</label>
                            <input type="text" placeholder="e.g. Custom Monogram Inquiry / Order #1042" class="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-xs text-on-surface focus:outline-none focus:border-primary">
                        </div>
                        <div>
                            <label class="block text-xs font-label-caps uppercase tracking-wider text-on-surface mb-1">How can we assist you?</label>
                            <textarea required rows="4" placeholder="Tell us about your query, styling advice, or shipping question..." class="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-xs text-on-surface focus:outline-none focus:border-primary resize-none"></textarea>
                        </div>
                        <div class="pt-2 flex gap-3">
                            <button type="button" onclick="AaryaModals.closeContact()" class="w-1/2 py-3 rounded-xl border border-outline-variant font-label-caps text-xs uppercase tracking-widest hover:border-primary transition-colors">
                                Cancel
                            </button>
                            <button type="submit" class="w-1/2 py-3 rounded-xl bg-primary text-on-primary font-label-caps text-xs uppercase tracking-widest hover:bg-inverse-surface transition-colors shadow-md">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Gift Cards Modal -->
            <div id="modal-giftcard" class="fixed inset-0 z-[120] hidden items-center justify-center p-4">
                <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" onclick="AaryaModals.closeGiftCard()"></div>
                <div class="relative bg-surface border border-outline-variant/30 w-full max-w-md rounded-2xl shadow-2xl p-6 sm:p-8 z-10 max-h-[92vh] overflow-y-auto animate-fade-in text-on-surface">
                    <button onclick="AaryaModals.closeGiftCard()" class="absolute top-5 right-5 p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-variant/40 transition-all">
                        <span class="material-symbols-outlined text-lg">close</span>
                    </button>
                    
                    <div class="text-center mb-6">
                        <span class="material-symbols-outlined text-primary text-3xl mb-1">card_giftcard</span>
                        <h3 class="font-display-lg text-2xl text-primary font-bold">AARYA Gift Voucher</h3>
                        <p class="text-xs text-on-surface-variant mt-1">Delivered immediately via email with a personalised note.</p>
                    </div>

                    <!-- Visual Gift Card Preview -->
                    <div class="relative rounded-2xl p-6 mb-6 text-on-primary overflow-hidden shadow-lg bg-gradient-to-tr from-[#3a201c] via-[#5c342f] to-[#7f4e46]">
                        <div class="flex justify-between items-start mb-6">
                            <span class="font-display-lg text-xl tracking-widest font-bold">AARYA</span>
                            <span class="text-[10px] font-label-caps uppercase tracking-widest border border-white/30 px-2 py-0.5 rounded-full">Digital Card</span>
                        </div>
                        <div class="text-xs opacity-80 mb-1">VOUCHER VALUE</div>
                        <div id="gift-card-display-amount" class="text-2xl font-bold font-display-lg">₹2,500</div>
                    </div>

                    <!-- Denomination Picker -->
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-label-caps uppercase tracking-wider text-on-surface mb-2">Select Amount</label>
                            <div class="grid grid-cols-3 gap-2">
                                <button type="button" onclick="AaryaModals.selectGiftAmount(1000)" class="gift-amt-btn py-2 text-xs font-bold rounded-xl border border-outline-variant transition-all hover:border-primary">₹1,000</button>
                                <button type="button" onclick="AaryaModals.selectGiftAmount(2500)" class="gift-amt-btn py-2 text-xs font-bold rounded-xl border-2 border-primary bg-primary/10 text-primary transition-all">₹2,500</button>
                                <button type="button" onclick="AaryaModals.selectGiftAmount(5000)" class="gift-amt-btn py-2 text-xs font-bold rounded-xl border border-outline-variant transition-all hover:border-primary">₹5,000</button>
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-label-caps uppercase tracking-wider text-on-surface mb-1">Recipient Email</label>
                            <input id="gift-recipient-email" type="email" placeholder="friend@example.com" class="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-xs text-on-surface focus:outline-none focus:border-primary">
                        </div>

                        <div>
                            <label class="block text-xs font-label-caps uppercase tracking-wider text-on-surface mb-1">Personal Message</label>
                            <textarea id="gift-recipient-msg" rows="2" placeholder="Wishing you timeless elegance with AARYA..." class="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-xs text-on-surface focus:outline-none focus:border-primary resize-none"></textarea>
                        </div>

                        <button onclick="AaryaModals.addGiftCardToBag()" class="w-full py-3.5 rounded-xl bg-primary text-on-primary font-label-caps text-xs uppercase tracking-widest hover:bg-inverse-surface transition-colors shadow-md flex items-center justify-center gap-2">
                            <span class="material-symbols-outlined text-sm">shopping_bag</span> Add Gift Voucher to Bag
                        </button>
                    </div>
                </div>
            </div>
            <!-- Manifesto Modal -->
            <div id="modal-manifesto" class="fixed inset-0 z-[120] hidden items-center justify-center p-4">
                <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" onclick="AaryaModals.closeManifesto()"></div>
                <div class="relative bg-surface border border-outline-variant/30 w-full max-w-2xl rounded-2xl shadow-2xl p-6 sm:p-10 z-10 max-h-[90vh] overflow-y-auto animate-fade-in text-on-surface">
                    <button onclick="AaryaModals.closeManifesto()" class="absolute top-5 right-5 p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-variant/40 transition-all">
                        <span class="material-symbols-outlined text-lg">close</span>
                    </button>
                    
                    <div class="text-center mb-8">
                        <span class="font-label-caps text-xs uppercase tracking-widest text-primary font-bold">The AARYA Philosophy</span>
                        <h3 class="font-display-lg text-3xl text-primary font-bold mt-1">Our Manifesto</h3>
                        <p class="font-display-lg text-sm italic text-on-surface-variant mt-1">"Art You Carry, Heritage You Live."</p>
                    </div>

                    <div class="space-y-6 text-on-surface font-body-md text-sm leading-relaxed">
                        <div class="p-5 rounded-2xl bg-surface-container-low border border-outline-variant/30">
                            <h4 class="font-bold text-base text-primary mb-2 flex items-center gap-2">
                                <span class="material-symbols-outlined text-primary text-xl">palette</span> 1. Art in the Everyday
                            </h4>
                            <p class="text-on-surface-variant">We reject the notion that fine art belongs solely within quiet museum walls or gilded frames. Art is kinetic. It breathes when you commute, travels with you to meetings, and carries your daily essentials. Every AARYA tote turns everyday sidewalks into personal galleries.</p>
                        </div>

                        <div class="p-5 rounded-2xl bg-surface-container-low border border-outline-variant/30">
                            <h4 class="font-bold text-base text-primary mb-2 flex items-center gap-2">
                                <span class="material-symbols-outlined text-primary text-xl">spa</span> 2. Uncompromising Slow Fashion
                            </h4>
                            <p class="text-on-surface-variant">In an era of fleeting trends and disposable garments, we honor patience. We weave with natural, heavyweight sustainable organic canvas, vegetable-based dyes, and durable archival pigments built to withstand years of journeys.</p>
                        </div>

                        <div class="p-5 rounded-2xl bg-surface-container-low border border-outline-variant/30">
                            <h4 class="font-bold text-base text-primary mb-2 flex items-center gap-2">
                                <span class="material-symbols-outlined text-primary text-xl">handshake</span> 3. Honoring the Artisan Hand
                            </h4>
                            <p class="text-on-surface-variant">Every brushstroke, rhythm, and stitch represents generations of Indian heritage, music, and craft folklore. We partner directly with master artisans, ensuring ethical wages, fair trade, and dignity in every creation.</p>
                        </div>
                    </div>

                    <div class="mt-8 pt-6 border-t border-surface-variant flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p class="text-xs text-on-surface-variant italic font-display-lg">Handcrafted in India • Designed for the World</p>
                        <button onclick="AaryaModals.closeManifesto()" class="w-full sm:w-auto px-8 py-3 rounded-full bg-primary text-on-primary font-label-caps text-xs uppercase tracking-widest hover:bg-inverse-surface transition-colors shadow-md">
                            Explore Collections
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modalContainer);
    }

    // Global Modal Controllers
    let currentGiftAmount = 2500;

    window.AaryaModals = {
        openManifesto: function () {
            const modal = document.getElementById('modal-manifesto');
            if (modal) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                document.body.style.overflow = 'hidden';
            }
        },

        closeManifesto: function () {
            const modal = document.getElementById('modal-manifesto');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                document.body.style.overflow = '';
            }
        },

        openPolicy: function (type = 'shipping') {
            const modal = document.getElementById('modal-policy');
            const data = POLICY_DATA[type] || POLICY_DATA.shipping;

            document.getElementById('policy-title').innerText = data.title;
            document.getElementById('policy-icon').innerText = data.icon;
            document.getElementById('policy-content').innerHTML = data.content;

            // Highlight active tab
            document.querySelectorAll('.policy-tab-btn').forEach(btn => {
                btn.classList.remove('bg-primary', 'text-on-primary', 'border-primary');
                btn.classList.add('text-on-surface-variant', 'hover:bg-surface-variant/40');
            });
            const activeTab = document.getElementById(`tab-${type}`);
            if (activeTab) {
                activeTab.classList.remove('text-on-surface-variant', 'hover:bg-surface-variant/40');
                activeTab.classList.add('bg-primary', 'text-on-primary', 'border-primary');
            }

            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        },

        closePolicy: function () {
            const modal = document.getElementById('modal-policy');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                document.body.style.overflow = '';
            }
        },

        openContact: function () {
            const modal = document.getElementById('modal-contact');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        },

        closeContact: function () {
            const modal = document.getElementById('modal-contact');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                document.body.style.overflow = '';
            }
        },

        handleContactSubmit: function (e) {
            e.preventDefault();
            this.closeContact();
            if (typeof showToast === 'function') {
                showToast('Thank you! Your message has been received. Our concierge will be in touch shortly.');
            } else {
                alert('Thank you! Your message has been received.');
            }
            e.target.reset();
        },

        openGiftCard: function () {
            const modal = document.getElementById('modal-giftcard');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        },

        closeGiftCard: function () {
            const modal = document.getElementById('modal-giftcard');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                document.body.style.overflow = '';
            }
        },

        selectGiftAmount: function (amount) {
            currentGiftAmount = amount;
            document.getElementById('gift-card-display-amount').innerText = `₹${amount.toLocaleString('en-IN')}`;
            document.querySelectorAll('.gift-amt-btn').forEach(btn => {
                if (btn.innerText.includes(amount.toLocaleString('en-IN'))) {
                    btn.className = 'gift-amt-btn py-2 text-xs font-bold rounded-xl border-2 border-primary bg-primary/10 text-primary transition-all';
                } else {
                    btn.className = 'gift-amt-btn py-2 text-xs font-bold rounded-xl border border-outline-variant transition-all hover:border-primary';
                }
            });
        },

        addGiftCardToBag: function () {
            const email = document.getElementById('gift-recipient-email').value;
            const giftItem = {
                id: `gift-${Date.now()}`,
                name: `AARYA Gift Voucher (₹${currentGiftAmount.toLocaleString('en-IN')})`,
                price: currentGiftAmount,
                image: 'assets/hero_bag_refined.webp',
                qty: 1,
                selectedColor: email ? `Sent to: ${email}` : 'Digital Code Delivery'
            };

            // Hook into existing cart data structure if available
            if (typeof cart !== 'undefined') {
                cart.push(giftItem);
                if (typeof updateCartUI === 'function') updateCartUI();
                if (typeof updateCartBadge === 'function') updateCartBadge();
            }

            this.closeGiftCard();

            if (typeof showToast === 'function') {
                showToast(`Gift Voucher (₹${currentGiftAmount.toLocaleString('en-IN')}) added to bag!`);
            }
            if (typeof toggleDrawer === 'function') {
                toggleDrawer();
            }
        },

        share: async function () {
            const shareData = {
                title: 'AARYA | Timeless Handcrafted Luxury Totes',
                text: 'Discover timeless sustainable luxury totes designed and handcrafted by AARYA Studio.',
                url: window.location.href
            };

            if (navigator.share) {
                try {
                    await navigator.share(shareData);
                    return;
                } catch (err) {
                    // Fallback to clipboard if user dismissed or error
                }
            }

            // Clipboard fallback
            if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
                if (typeof showToast === 'function') {
                    showToast('Link copied to clipboard ✓');
                } else {
                    alert('Link copied to clipboard!');
                }
            }
        }
    };

    // Automatic element hook-up across DOM
    function autoBindPlaceholderLinks() {
        // Handle all links with specific text content or attributes
        document.querySelectorAll('a, button').forEach(el => {
            const text = (el.textContent || '').trim().toLowerCase();

            // Shipping policy
            if (text === 'shipping policy') {
                el.removeAttribute('href');
                el.style.cursor = 'pointer';
                el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); AaryaModals.openPolicy('shipping'); });
            }
            // Returns policy
            else if (text === 'returns & exchange' || text === 'returns & exchanges') {
                el.removeAttribute('href');
                el.style.cursor = 'pointer';
                el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); AaryaModals.openPolicy('returns'); });
            }
            // Privacy policy
            else if (text === 'privacy policy') {
                el.removeAttribute('href');
                el.style.cursor = 'pointer';
                el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); AaryaModals.openPolicy('privacy'); });
            }
            // Terms of service
            else if (text === 'terms of service' || text === 'terms') {
                el.removeAttribute('href');
                el.style.cursor = 'pointer';
                el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); AaryaModals.openPolicy('terms'); });
            }
            // Contact Us
            else if (text === 'contact us') {
                el.removeAttribute('href');
                el.style.cursor = 'pointer';
                el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); AaryaModals.openContact(); });
            }
            // Gift Cards
            else if (text === 'gift cards') {
                el.removeAttribute('href');
                el.style.cursor = 'pointer';
                el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); AaryaModals.openGiftCard(); });
            }
            // Read Our Manifesto
            else if (text.includes('manifesto')) {
                el.removeAttribute('href');
                el.style.cursor = 'pointer';
                el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); AaryaModals.openManifesto(); });
            }

            // Social icons in footer
            const iconSpan = el.querySelector('.material-symbols-outlined');
            if (iconSpan) {
                const iconName = iconSpan.textContent.trim();
                if (iconName === 'share') {
                    el.removeAttribute('href');
                    el.style.cursor = 'pointer';
                    el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); AaryaModals.share(); });
                } else if (iconName === 'photo_camera') {
                    el.setAttribute('href', 'https://instagram.com');
                    el.setAttribute('target', '_blank');
                    el.setAttribute('rel', 'noopener noreferrer');
                }
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                AaryaModals.closePolicy();
                AaryaModals.closeContact();
                AaryaModals.closeGiftCard();
                AaryaModals.closeManifesto();
            }
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            injectModalTemplates();
            autoBindPlaceholderLinks();
        });
    } else {
        injectModalTemplates();
        autoBindPlaceholderLinks();
    }
})();
