/**
 * MULTITECH34 - JAVASCRIPT PRODUCTION
 * Version: 5.0
 * Auteur: Bastien Ferrer
 * 
 * Code nettoyÃƒÂ© et optimisÃƒÂ© pour la production
 */

(function() {
    'use strict';

    // =========================================
    // CONFIGURATION
    // =========================================
    const CONFIG = {
        phone: '06 49 95 52 98',
        phoneLink: 'tel:0649955298',
        email: 'babferrer@icloud.com',
        company: 'Multitech34',
        owner: 'Bastien',
        headerOffset: 100,
        madisonDelay: 8000, // DÃƒÂ©lai avant ouverture auto du chat (8s)
        typingDelay: 1200   // DÃƒÂ©lai de frappe simulÃƒÂ©
    };

    // =========================================
    // INITIALISATION AU CHARGEMENT
    // =========================================
    document.addEventListener('DOMContentLoaded', () => {
        initMobileMenu();
        initSmoothScroll();
        initMadisonAI();
        initLazyLoading();
        console.log(`Ã¢Å“â€¦ ${CONFIG.company} v5.0 - SystÃƒÂ¨me initialisÃƒÂ©`);
    });

    // =========================================
    // 1. MENU MOBILE
    // =========================================
    function initMobileMenu() {
        const btn = document.getElementById('mobile-menu-button');
        const menu = document.getElementById('mobile-menu');
        
        if (!btn || !menu) return;

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = !menu.classList.contains('hidden');
            
            menu.classList.toggle('hidden');
            updateMenuIcon(btn, !isOpen);
        });

        // Fermer en cliquant ailleurs
        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && !btn.contains(e.target)) {
                if (!menu.classList.contains('hidden')) {
                    menu.classList.add('hidden');
                    updateMenuIcon(btn, false);
                }
            }
        });

        // Fermer avec Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
                menu.classList.add('hidden');
                updateMenuIcon(btn, false);
            }
        });
    }

    function updateMenuIcon(btn, isOpen) {
        const icon = btn.querySelector('i');
        if (!icon) return;
        
        icon.classList.remove(isOpen ? 'fa-bars' : 'fa-times');
        icon.classList.add(isOpen ? 'fa-times' : 'fa-bars');
    }

    // =========================================
    // 2. SCROLL FLUIDE
    // =========================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#' || targetId === '#!') return;
                
                const targetElement = document.querySelector(targetId);
                if (!targetElement) return;

                e.preventDefault();
                
                const offsetPosition = targetElement.getBoundingClientRect().top 
                    + window.pageYOffset 
                    - CONFIG.headerOffset;
        
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Fermer le menu mobile si ouvert
                const menu = document.getElementById('mobile-menu');
                if (menu && !menu.classList.contains('hidden')) {
                    menu.classList.add('hidden');
                }
            });
        });
    }

    // =========================================
    // 3. MADISON AI - ASSISTANT VIRTUEL
    // =========================================
    
    // Base de connaissances professionnelle
    const KNOWLEDGE_BASE = [
        {
            keywords: ['urgence', 'fuite', 'inondation', 'eau partout', 'catastrophe', 'vite'],
            response: `Ã°Å¸Å¡Â¨ <strong>Urgence dÃƒÂ©tectÃƒÂ©e !</strong><br>
                N'attendez pas, appelez immÃƒÂ©diatement ${CONFIG.owner} :<br>
                <a href="${CONFIG.phoneLink}" class="font-bold text-red-600 text-lg">${CONFIG.phone}</a><br>
                <span class="text-xs text-gray-500">Intervention 24h/24, 7j/7</span>`,
            priority: 10
        },
        {
            keywords: ['prix', 'tarif', 'combien', 'devis', 'coÃƒÂ»t', 'budget', 'cher'],
            response: `Ã°Å¸â€™Â° Excellente question ! Voici nos tarifs indicatifs :<br><br>
                Ã¢â‚¬Â¢ <strong>Diagnostic urgence :</strong> 89Ã¢â€šÂ¬ TTC<br>
                Ã¢â‚¬Â¢ <strong>Entretien chaudiÃƒÂ¨re :</strong> dÃƒÂ¨s 99Ã¢â€šÂ¬/an<br>
                Ã¢â‚¬Â¢ <strong>Entretien clim :</strong> dÃƒÂ¨s 89Ã¢â€šÂ¬<br><br>
                ${CONFIG.owner} prÃƒÂ©fÃƒÂ¨re toujours voir sur place avant de chiffrer prÃƒÂ©cisÃƒÂ©ment. 
                <a href="contact.html" class="text-primary font-bold">Demandez un devis gratuit</a> !`
        },
        {
            keywords: ['climatisation', 'clim', 'split', 'gainable', 'froid', 'chaud'],
            response: `Ã¢Ââ€žÃ¯Â¸Â <strong>Climatisation ?</strong> Vous ÃƒÂªtes au bon endroit !<br><br>
                ${CONFIG.owner} installe et entretient :<br>
                Ã¢â‚¬Â¢ Mono-split & Multi-split<br>
                Ã¢â‚¬Â¢ Gainable (luxe invisible)<br>
                Ã¢â‚¬Â¢ Clim rÃƒÂ©versible chaud/froid<br><br>
                <strong>SpÃƒÂ©cialitÃƒÂ© :</strong> Traitement anti-corrosion pour le littoral Ã°Å¸Å’Å <br>
                <a href="climatisation.html" class="text-primary font-bold">En savoir plus Ã¢â€ â€™</a>`
        },
        {
            keywords: ['chauffage', 'chaudiÃƒÂ¨re', 'radiateur', 'pac', 'pompe ÃƒÂ  chaleur', 'froid chez moi'],
            response: `Ã°Å¸â€Â¥ <strong>ProblÃƒÂ¨me de chauffage ?</strong><br><br>
                ${CONFIG.owner} est certifiÃƒÂ© <strong>RGE QualiPAC</strong>. Il s'occupe de :<br>
                Ã¢â‚¬Â¢ Entretien chaudiÃƒÂ¨re gaz (obligatoire)<br>
                Ã¢â‚¬Â¢ Installation pompe ÃƒÂ  chaleur<br>
                Ã¢â‚¬Â¢ DÃƒÂ©sembouage radiateurs<br><br>
                <a href="chauffage.html" class="text-primary font-bold">Voir les solutions Ã¢â€ â€™</a>`
        },
        {
            keywords: ['calcaire', 'adoucisseur', 'tartre', 'eau dure', 'blanc', 'entartrÃƒÂ©'],
            response: `Ã°Å¸Å¡Â° <strong>Le calcaire, ce flÃƒÂ©au !</strong><br><br>
                Ãƒâ‚¬ Montpellier/Lattes, l'eau est trÃƒÂ¨s dure (TH > 30Ã‚Â°f). RÃƒÂ©sultat :<br>
                Ã¢â‚¬Â¢ Robinetterie qui blanchit<br>
                Ã¢â‚¬Â¢ Chauffe-eau qui claque prÃƒÂ©maturÃƒÂ©ment<br>
                Ã¢â‚¬Â¢ Peau qui tire<br><br>
                <strong>Solution :</strong> Adoucisseur volumÃƒÂ©trique posÃƒÂ© par ${CONFIG.owner}.<br>
                <a href="plomberie.html" class="text-primary font-bold">ProtÃƒÂ©gez votre maison Ã¢â€ â€™</a>`
        },
        {
            keywords: ['sel', 'mer', 'littoral', 'rouille', 'corrosion', 'palavas', 'grande-motte', 'grau'],
            response: `Ã°Å¸Å’Å  <strong>Vous ÃƒÂªtes en bord de mer ?</strong><br><br>
                L'air salin attaque les clims standards en 3 ans !<br>
                ${CONFIG.owner} installe du matÃƒÂ©riel traitÃƒÂ© <strong>"Blue Fin"</strong> anti-corrosion.<br><br>
                <a href="littoral.html" class="text-primary font-bold">Solutions littoral Ã¢â€ â€™</a>`
        },
        {
            keywords: ['boue', 'radiateur froid', 'dÃƒÂ©sembouage', 'circuit', 'bas froid'],
            response: `Ã¢â„¢Â¨Ã¯Â¸Â <strong>Radiateur froid en bas ?</strong><br><br>
                C'est de la boue (oxydes mÃƒÂ©talliques) qui s'accumule. ConsÃƒÂ©quences :<br>
                Ã¢â‚¬Â¢ +15% sur la facture<br>
                Ã¢â‚¬Â¢ Usure prÃƒÂ©maturÃƒÂ©e de la chaudiÃƒÂ¨re<br><br>
                <strong>Solution :</strong> DÃƒÂ©sembouage hydrodynamique par ${CONFIG.owner}.<br>
                <a href="chauffage.html" class="text-primary font-bold">En savoir plus Ã¢â€ â€™</a>`
        },
        {
            keywords: ['lattes', 'montpellier', 'mauguio', 'pÃƒÂ©rols', 'secteur', 'zone', 'oÃƒÂ¹', 'intervient'],
            response: `Ã°Å¸â€œÂ <strong>Zone d'intervention :</strong><br><br>
                Ã¢â‚¬Â¢ <strong>Base :</strong> Lattes (intervention < 30min)<br>
                Ã¢â‚¬Â¢ Montpellier et mÃƒÂ©tropole<br>
                Ã¢â‚¬Â¢ Littoral : Palavas Ã¢â€ â€™ Grau-du-Roi<br><br>
                <a href="lattes.html" class="text-primary font-bold">Voir les zones Ã¢â€ â€™</a>`
        },
        {
            keywords: ['syndic', 'copropriÃƒÂ©tÃƒÂ©', 'bailleur', 'agence', 'locataire', 'professionnel'],
            response: `Ã°Å¸ÂÂ¢ <strong>Vous ÃƒÂªtes un professionnel ?</strong><br><br>
                ${CONFIG.owner} propose des <strong>contrats d'astreinte</strong> pour syndics et bailleurs :<br>
                Ã¢â‚¬Â¢ Intervention prioritaire 24/7<br>
                Ã¢â‚¬Â¢ Rapport photo immÃƒÂ©diat<br>
                Ã¢â‚¬Â¢ Tarifs nÃƒÂ©gociÃƒÂ©s<br><br>
                <a href="depannage.html" class="text-primary font-bold">Offres pros Ã¢â€ â€™</a>`
        },
        {
            keywords: ['kit', 'diy', 'moi-mÃƒÂªme', 'produit', 'acheter', 'boutique'],
            response: `Ã°Å¸Â§Â° <strong>Envie de le faire vous-mÃƒÂªme ?</strong><br><br>
                DÃƒÂ©couvrez nos kits DIY professionnels :<br>
                Ã¢â‚¬Â¢ Kit entretien clim : 39Ã¢â€šÂ¬<br>
                Ã¢â‚¬Â¢ Kit urgence plomberie : 29Ã¢â€šÂ¬<br>
                Ã¢â‚¬Â¢ VidÃƒÂ©o tuto incluse !<br><br>
                <a href="boutique.html" class="text-primary font-bold">Voir la boutique Ã¢â€ â€™</a>`
        },
        {
            keywords: ['contrat', 'entretien', 'annuel', 'maintenance', 'abonnement'],
            response: `Ã°Å¸â€œâ€¹ <strong>Contrats d'entretien annuels :</strong><br><br>
                Ã¢â‚¬Â¢ ChaudiÃƒÂ¨re gaz : 99Ã¢â€šÂ¬/an<br>
                Ã¢â‚¬Â¢ Clim rÃƒÂ©versible : 129Ã¢â€šÂ¬/an<br>
                Ã¢â‚¬Â¢ Pack maison complÃƒÂ¨te : 279Ã¢â€šÂ¬/an<br><br>
                <strong>Avantage :</strong> -15% sur tous les dÃƒÂ©pannages !<br>
                <a href="boutique.html#services" class="text-primary font-bold">Souscrire Ã¢â€ â€™</a>`
        },
        {
            keywords: ['bonjour', 'salut', 'hello', 'coucou', 'hey', 'bonsoir'],
            response: `Bonjour ! Ã°Å¸â€˜â€¹<br><br>
                Je suis Madison, l'assistante virtuelle de ${CONFIG.owner}.<br>
                Comment puis-je vous aider aujourd'hui ?<br><br>
                <em class="text-xs text-gray-500">Tapez votre question ou dÃƒÂ©crivez votre problÃƒÂ¨me...</em>`
        },
        {
            keywords: ['merci', 'super', 'gÃƒÂ©nial', 'parfait', 'top'],
            response: `Avec plaisir ! Ã°Å¸ËœÅ <br><br>
                N'hÃƒÂ©sitez pas si vous avez d'autres questions.<br>
                Et si vous voulez parler directement ÃƒÂ  ${CONFIG.owner} :<br>
                <a href="${CONFIG.phoneLink}" class="font-bold text-primary">${CONFIG.phone}</a>`
        }
    ];

    let isChatOpen = false;

    function initMadisonAI() {
        // Ouvrir automatiquement aprÃƒÂ¨s un dÃƒÂ©lai (si pas dÃƒÂ©jÃƒÂ  vu)
        if (!sessionStorage.getItem('madison_shown')) {
            setTimeout(() => {
                if (!isChatOpen) {
                    // On ne force plus l'ouverture, juste on garde le bouton visible
                    // L'utilisateur cliquera s'il veut
                }
            }, CONFIG.madisonDelay);
        }

        // Gestion de la touche EntrÃƒÂ©e
        document.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && document.activeElement.id === 'madisonInput') {
                window.sendMessage();
            }
        });
    }

    // Fonction globale : Toggle chat
    window.toggleMadison = function() {
        const chat = document.getElementById('madisonChat');
        const messages = document.getElementById('madisonMessages');
        
        if (!chat || !messages) return;

        isChatOpen = !isChatOpen;
        chat.classList.toggle('active');
        sessionStorage.setItem('madison_shown', 'true');

        // Message de bienvenue si premier affichage
        if (isChatOpen && messages.children.length === 0) {
            addMessage(
                `Bonjour ! Ã°Å¸â€˜â€¹ Je suis <strong>Madison</strong>, l'assistante virtuelle de ${CONFIG.owner}.<br><br>
                Une fuite ? Un projet clim ? Dites-moi tout, je vous oriente !`,
                'madison'
            );
        }
    };

    // Fonction globale : Envoyer message
    window.sendMessage = function() {
        const input = document.getElementById('madisonInput');
        if (!input) return;

        const text = input.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        input.value = '';
        
        processMessage(text);
    };

    // Traitement du message utilisateur
    function processMessage(text) {
        showTyping();
        
        setTimeout(() => {
            hideTyping();
            
            const lowerText = text.toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, ''); // Supprime les accents pour la recherche

            // Chercher la meilleure correspondance
            let bestMatch = null;
            let bestScore = 0;

            for (const item of KNOWLEDGE_BASE) {
                const score = item.keywords.reduce((acc, keyword) => {
                    const normalizedKeyword = keyword.toLowerCase()
                        .normalize('NFD')
                        .replace(/[\u0300-\u036f]/g, '');
                    return acc + (lowerText.includes(normalizedKeyword) ? 1 : 0);
                }, 0);

                // Bonus pour prioritÃƒÂ©
                const finalScore = score + (item.priority || 0);

                if (finalScore > bestScore) {
                    bestScore = finalScore;
                    bestMatch = item;
                }
            }

            if (bestMatch && bestScore > 0) {
                addMessage(bestMatch.response, 'madison');
            } else {
                // RÃƒÂ©ponse par dÃƒÂ©faut
                addMessage(
                    `Ã°Å¸Â¤â€ Je ne suis pas certaine de bien comprendre...<br><br>
                    Pour une rÃƒÂ©ponse prÃƒÂ©cise, le mieux est d'appeler ${CONFIG.owner} directement :<br>
                    <a href="${CONFIG.phoneLink}" class="font-bold text-primary text-lg">${CONFIG.phone}</a><br><br>
                    <span class="text-xs text-gray-500">Ou essayez de reformuler votre question !</span>`,
                    'madison'
                );
            }
        }, CONFIG.typingDelay);
    }

    // Afficher un message dans le chat
    function addMessage(html, sender) {
        const container = document.getElementById('madisonMessages');
        if (!container) return;

        const div = document.createElement('div');
        div.className = `flex mb-4 ${sender === 'user' ? 'justify-end' : 'justify-start'}`;
        
        const avatar = sender === 'madison' 
            ? `<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs mr-2 shrink-0 shadow-sm">M</div>` 
            : '';

        const bubbleClass = sender === 'user' 
            ? 'bg-primary text-white rounded-br-none' 
            : 'bg-gray-100 text-gray-800 rounded-bl-none';

        div.innerHTML = `
            ${avatar}
            <div class="message-bubble p-3 rounded-2xl text-sm max-w-[85%] shadow-sm ${bubbleClass}">
                ${html}
            </div>
        `;
        
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    }

    // Indicateur de frappe
    function showTyping() {
        const container = document.getElementById('madisonMessages');
        if (!container) return;

        const div = document.createElement('div');
        div.id = 'typingIndicator';
        div.className = 'flex justify-start mb-4 items-center';
        div.innerHTML = `
            <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs mr-2">M</div>
            <div class="bg-gray-100 p-3 rounded-2xl rounded-bl-none flex space-x-1">
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
            </div>
        `;
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    }

    function hideTyping() {
        const el = document.getElementById('typingIndicator');
        if (el) el.remove();
    }

    // =========================================
    // 4. LAZY LOADING IMAGES
    // =========================================
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[data-src]');
            
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }

    // =========================================
    // 5. UTILITAIRES EXPOSÃƒâ€°S
    // =========================================
    window.Multitech34 = {
        config: CONFIG,
        version: '5.0',
        
        // Fonction utilitaire pour tracking (ÃƒÂ  connecter ÃƒÂ  Google Analytics)
        trackEvent: function(category, action, label) {
            if (typeof gtag === 'function') {
                gtag('event', action, {
                    'event_category': category,
                    'event_label': label
                });
            }
            console.log(`Ã°Å¸â€œÅ  Event: ${category} / ${action} / ${label}`);
        }
    };

})();
