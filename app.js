// AI Command Translator Application

class AICommandTranslator {
    constructor() {
        // Command data
        this.commands = [
            {"english": "Open the file", "spanish": "Abre el archivo", "category": "file_operation", "confidence": 0.95},
            {"english": "Close the window", "spanish": "Cierra la ventana", "category": "window_operation", "confidence": 0.92},
            {"english": "Save the document", "spanish": "Guarda el documento", "category": "file_operation", "confidence": 0.94},
            {"english": "Print the page", "spanish": "Imprime la página", "category": "printing", "confidence": 0.91},
            {"english": "Copy this text", "spanish": "Copia este texto", "category": "text_operation", "confidence": 0.96},
            {"english": "Paste the content", "spanish": "Pega el contenido", "category": "text_operation", "confidence": 0.93},
            {"english": "Delete this item", "spanish": "Elimina este elemento", "category": "editing", "confidence": 0.89},
            {"english": "Undo last action", "spanish": "Deshaz la última acción", "category": "editing", "confidence": 0.87},
            {"english": "Create new folder", "spanish": "Crear nueva carpeta", "category": "file_operation", "confidence": 0.90},
            {"english": "Search for files", "spanish": "Buscar archivos", "category": "search", "confidence": 0.92},
            {"english": "Turn on the lights", "spanish": "Enciende las luces", "category": "smart_home", "confidence": 0.94},
            {"english": "Set alarm for 7 AM", "spanish": "Pon alarma para las 7 AM", "category": "time_management", "confidence": 0.88},
            {"english": "Play music", "spanish": "Reproduce música", "category": "media_control", "confidence": 0.95},
            {"english": "Stop the video", "spanish": "Para el video", "category": "media_control", "confidence": 0.93},
            {"english": "Increase volume", "spanish": "Aumenta el volumen", "category": "audio_control", "confidence": 0.91},
            {"english": "Decrease brightness", "spanish": "Disminuye el brillo", "category": "display_control", "confidence": 0.89},
            {"english": "Send the email", "spanish": "Envía el correo", "category": "communication", "confidence": 0.92},
            {"english": "Make a phone call", "spanish": "Hacer una llamada", "category": "communication", "confidence": 0.90},
            {"english": "Check the weather", "spanish": "Consulta el clima", "category": "information", "confidence": 0.94},
            {"english": "Set a reminder", "spanish": "Establece un recordatorio", "category": "scheduling", "confidence": 0.87}
        ];

        // Techniques data
        this.techniques = [
            {
                "name": "Neural Machine Translation (NMT)",
                "description": "Uses deep neural networks to translate entire sentences at once, considering context and meaning.",
                "advantages": ["High accuracy", "Context-aware", "Fluent output", "Handles idioms well"],
                "disadvantages": ["Requires large datasets", "Computationally intensive", "Black box approach"],
                "useCase": "Best for general-purpose translation with large vocabulary"
            },
            {
                "name": "Transformer Models",
                "description": "Advanced architecture using self-attention mechanisms for superior translation quality.",
                "advantages": ["State-of-the-art accuracy", "Parallel processing", "Long-range dependencies", "Scalable"],
                "disadvantages": ["Very high computational cost", "Complex implementation", "Large model size"],
                "useCase": "Ideal for high-quality, production-grade translation systems"
            },
            {
                "name": "Pre-trained Language Models",
                "description": "Leverage models like GPT and BERT that have been trained on massive text corpora.",
                "advantages": ["Quick to implement", "High accuracy", "Multi-lingual support", "Continuous improvements"],
                "disadvantages": ["API dependency", "Usage costs", "Limited customization"],
                "useCase": "Perfect for rapid prototyping and general translation needs"
            },
            {
                "name": "Rule-Based Systems",
                "description": "Uses predefined linguistic rules and dictionaries for translation.",
                "advantages": ["Predictable output", "No training data needed", "Fast processing", "Transparent logic"],
                "disadvantages": ["Rigid translations", "Poor handling of idioms", "Requires expert knowledge"],
                "useCase": "Suitable for domain-specific, structured commands"
            }
        ];

        // Categories data
        this.categories = [
            {"name": "File Operations", "icon": "📁", "commands": ["Open the file", "Save the document", "Create new folder"]},
            {"name": "System Commands", "icon": "💻", "commands": ["Close the window", "Undo last action", "Search for files"]},
            {"name": "Smart Home", "icon": "🏠", "commands": ["Turn on the lights", "Set alarm for 7 AM", "Check the weather"]},
            {"name": "Media Control", "icon": "🎵", "commands": ["Play music", "Stop the video", "Increase volume"]}
        ];

        this.translationHistory = [];
        this.savedTranslations = [];
        this.currentTab = 'translator';

        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        console.log('Initializing AI Command Translator...');
        this.bindEvents();
        this.renderTechniques();
        this.renderExamples();
        this.populateTechniqueSelectors();
        this.updateCharCounter();
        this.onLanguageDirectionChange();
    }

    bindEvents() {
        // Tab switching
        const tabButtons = document.querySelectorAll('.nav__tab');
        tabButtons.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Translation functionality
        const translateBtn = document.getElementById('translateBtn');
        if (translateBtn) {
            translateBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.translate();
            });
        }

        const inputText = document.getElementById('inputText');
        if (inputText) {
            inputText.addEventListener('input', () => this.updateCharCounter());
        }
        
        // Language direction change
        const languageDirection = document.getElementById('languageDirection');
        if (languageDirection) {
            languageDirection.addEventListener('change', () => this.onLanguageDirectionChange());
        }

        // Voice input simulation
        const voiceBtn = document.getElementById('voiceBtn');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.simulateVoiceInput();
            });
        }

        // Copy and save buttons
        const copyBtn = document.getElementById('copyBtn');
        if (copyBtn) {
            copyBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.copyTranslation();
            });
        }

        const saveBtn = document.getElementById('saveBtn');
        if (saveBtn) {
            saveBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.saveTranslation();
            });
        }

        // Example search and filter
        const exampleSearch = document.getElementById('exampleSearch');
        if (exampleSearch) {
            exampleSearch.addEventListener('input', (e) => this.filterExamples(e.target.value));
        }

        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => this.filterByCategory(e.target.value));
        }

        // Technique comparison
        const technique1 = document.getElementById('technique1');
        if (technique1) {
            technique1.addEventListener('change', () => this.updateComparison());
        }

        const technique2 = document.getElementById('technique2');
        if (technique2) {
            technique2.addEventListener('change', () => this.updateComparison());
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && this.currentTab === 'translator') {
                e.preventDefault();
                this.translate();
            }
        });

        console.log('Event binding completed');
    }

    switchTab(tabName) {
        console.log(`Switching to tab: ${tabName}`);
        
        // Update active tab
        const tabs = document.querySelectorAll('.nav__tab');
        tabs.forEach(tab => {
            tab.classList.remove('nav__tab--active');
        });
        
        const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeTab) {
            activeTab.classList.add('nav__tab--active');
        }

        // Update active content
        const contents = document.querySelectorAll('.tab-content');
        contents.forEach(content => {
            content.classList.remove('tab-content--active');
        });
        
        const activeContent = document.getElementById(tabName);
        if (activeContent) {
            activeContent.classList.add('tab-content--active');
        }

        this.currentTab = tabName;
    }

    updateCharCounter() {
        const input = document.getElementById('inputText');
        const counter = document.getElementById('charCounter');
        if (input && counter) {
            counter.textContent = `${input.value.length} characters`;
        }
    }

    onLanguageDirectionChange() {
        const direction = document.getElementById('languageDirection');
        if (!direction) return;

        const inputLabels = document.querySelectorAll('.translator__input .form-label');
        const outputLabels = document.querySelectorAll('.translator__output .form-label');
        
        if (direction.value === 'en-es') {
            if (inputLabels[0]) inputLabels[0].textContent = 'English Command';
            if (outputLabels[0]) outputLabels[0].textContent = 'Spanish Translation';
        } else {
            if (inputLabels[0]) inputLabels[0].textContent = 'Spanish Command';
            if (outputLabels[0]) outputLabels[0].textContent = 'English Translation';
        }
    }

    async translate() {
        const inputText = document.getElementById('inputText');
        if (!inputText || !inputText.value.trim()) {
            alert('Please enter a command to translate');
            return;
        }

        const text = inputText.value.trim();
        console.log(`Translating: ${text}`);

        this.showLoading(true);

        try {
            // Simulate processing delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            const direction = document.getElementById('languageDirection')?.value || 'en-es';
            const method = document.getElementById('translationMethod')?.value || 'ai-simulation';

            const result = this.performTranslation(text, direction, method);

            this.displayResult(result);
            this.addToHistory(text, result.translation, direction);
            
        } catch (error) {
            console.error('Translation error:', error);
            alert('Translation failed. Please try again.');
        } finally {
            this.showLoading(false);
        }
    }

    performTranslation(text, direction, method) {
        const isEnglishToSpanish = direction === 'en-es';
        let translation = '';
        let confidence = 0;

        // Find exact match first
        const exactMatch = this.commands.find(cmd => {
            const source = isEnglishToSpanish ? cmd.english : cmd.spanish;
            return source.toLowerCase() === text.toLowerCase();
        });

        if (exactMatch) {
            translation = isEnglishToSpanish ? exactMatch.spanish : exactMatch.english;
            confidence = exactMatch.confidence;
        } else {
            // Fuzzy matching
            const fuzzyMatch = this.findFuzzyMatch(text, direction);
            if (fuzzyMatch) {
                translation = isEnglishToSpanish ? fuzzyMatch.spanish : fuzzyMatch.english;
                confidence = fuzzyMatch.confidence * 0.8;
            } else {
                // Generate a simulated translation
                translation = this.generateSimulatedTranslation(text, direction, method);
                confidence = this.calculateSimulatedConfidence(text, method);
            }
        }

        return { translation, confidence };
    }

    findFuzzyMatch(text, direction) {
        const isEnglishToSpanish = direction === 'en-es';
        let bestMatch = null;
        let bestSimilarity = 0;

        this.commands.forEach(cmd => {
            const source = isEnglishToSpanish ? cmd.english : cmd.spanish;
            const similarity = this.calculateSimilarity(text.toLowerCase(), source.toLowerCase());
            if (similarity > 0.6 && similarity > bestSimilarity) {
                bestMatch = cmd;
                bestSimilarity = similarity;
            }
        });

        return bestMatch;
    }

    calculateSimilarity(str1, str2) {
        const words1 = str1.split(' ');
        const words2 = str2.split(' ');
        const commonWords = words1.filter(word => words2.includes(word));
        return commonWords.length / Math.max(words1.length, words2.length);
    }

    generateSimulatedTranslation(text, direction, method) {
        const isEnglishToSpanish = direction === 'en-es';
        
        const basicTranslations = {
            'open': 'abrir', 'close': 'cerrar', 'save': 'guardar', 'delete': 'eliminar',
            'copy': 'copiar', 'paste': 'pegar', 'create': 'crear', 'search': 'buscar',
            'turn': 'encender', 'set': 'establecer', 'play': 'reproducir', 'stop': 'parar',
            'increase': 'aumentar', 'decrease': 'disminuir', 'send': 'enviar', 'make': 'hacer',
            'check': 'consultar', 'file': 'archivo', 'window': 'ventana', 'document': 'documento',
            'folder': 'carpeta', 'music': 'música', 'video': 'video', 'email': 'correo',
            'the': 'el/la', 'a': 'un/una', 'this': 'este', 'that': 'ese'
        };

        if (isEnglishToSpanish) {
            const words = text.toLowerCase().split(' ');
            const translatedWords = words.map(word => basicTranslations[word] || `[${word}]`);
            return translatedWords.join(' ');
        } else {
            const reverseTranslations = Object.fromEntries(
                Object.entries(basicTranslations).map(([k, v]) => [v, k])
            );
            const words = text.toLowerCase().split(' ');
            const translatedWords = words.map(word => reverseTranslations[word] || `[${word}]`);
            return translatedWords.join(' ');
        }
    }

    calculateSimulatedConfidence(text, method) {
        const baseConfidence = {
            'ai-simulation': 0.85,
            'rule-based': 0.75,
            'pattern-matching': 0.65
        };

        let confidence = baseConfidence[method] || 0.70;
        
        const wordCount = text.split(' ').length;
        if (wordCount <= 3) confidence += 0.1;
        if (wordCount > 6) confidence -= 0.1;

        return Math.max(0.5, Math.min(1.0, confidence));
    }

    displayResult(result) {
        const resultDiv = document.getElementById('translationResult');
        const outputTools = document.getElementById('outputTools');
        const confidenceBar = document.getElementById('confidenceBar');
        const confidenceText = document.getElementById('confidenceText');

        if (resultDiv) {
            resultDiv.innerHTML = `<div class="translator__result-text">${result.translation}</div>`;
        }
        
        if (outputTools) {
            outputTools.classList.remove('hidden');
        }

        if (confidenceBar && confidenceText) {
            const confidencePercent = Math.round(result.confidence * 100);
            confidenceBar.style.width = `${confidencePercent}%`;
            confidenceText.textContent = `${confidencePercent}%`;
        }

        console.log(`Translation result: ${result.translation} (${Math.round(result.confidence * 100)}%)`);
    }

    addToHistory(input, output, direction) {
        const historyItem = {
            input,
            output,
            direction,
            timestamp: new Date().toLocaleTimeString()
        };

        this.translationHistory.unshift(historyItem);
        if (this.translationHistory.length > 10) {
            this.translationHistory.pop();
        }

        this.renderHistory();
    }

    renderHistory() {
        const historyList = document.getElementById('historyList');
        if (!historyList) return;
        
        if (this.translationHistory.length === 0) {
            historyList.innerHTML = '<div class="history-empty">No translations yet</div>';
            return;
        }

        historyList.innerHTML = this.translationHistory.map((item, index) => `
            <div class="history-item" onclick="app.loadFromHistory('${item.input.replace(/'/g, "\\'")}', '${item.direction}')">
                <div class="history-item__text">
                    <strong>${item.input}</strong>
                    <span class="history-item__arrow">→</span>
                    ${item.output}
                </div>
                <small>${item.timestamp}</small>
            </div>
        `).join('');
    }

    loadFromHistory(input, direction) {
        this.switchTab('translator');
        
        const inputField = document.getElementById('inputText');
        const directionField = document.getElementById('languageDirection');
        
        if (inputField) inputField.value = input;
        if (directionField) directionField.value = direction;
        
        this.onLanguageDirectionChange();
        this.updateCharCounter();
    }

    simulateVoiceInput() {
        const sampleCommands = [
            "Open the file",
            "Save the document", 
            "Turn on the lights",
            "Play music",
            "Check the weather"
        ];
        
        const randomCommand = sampleCommands[Math.floor(Math.random() * sampleCommands.length)];
        const inputField = document.getElementById('inputText');
        if (inputField) {
            inputField.value = randomCommand;
            this.updateCharCounter();
        }
        
        const btn = document.getElementById('voiceBtn');
        if (btn) {
            const originalText = btn.textContent;
            btn.textContent = '🎤 Listening...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
            }, 1000);
        }
    }

    copyTranslation() {
        const resultText = document.querySelector('.translator__result-text');
        if (resultText && navigator.clipboard) {
            navigator.clipboard.writeText(resultText.textContent).then(() => {
                const btn = document.getElementById('copyBtn');
                if (btn) {
                    const originalText = btn.textContent;
                    btn.textContent = '✓ Copied!';
                    setTimeout(() => {
                        btn.textContent = originalText;
                    }, 2000);
                }
            }).catch(() => {
                alert('Failed to copy to clipboard');
            });
        }
    }

    saveTranslation() {
        const input = document.getElementById('inputText');
        const resultText = document.querySelector('.translator__result-text');
        
        if (input && resultText && input.value && resultText.textContent) {
            const translation = {
                input: input.value,
                output: resultText.textContent,
                direction: document.getElementById('languageDirection')?.value || 'en-es',
                timestamp: new Date().toISOString()
            };
            
            this.savedTranslations.push(translation);
            
            const btn = document.getElementById('saveBtn');
            if (btn) {
                const originalText = btn.textContent;
                btn.textContent = '⭐ Saved!';
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 2000);
            }
        }
    }

    showLoading(show) {
        const modal = document.getElementById('loadingModal');
        if (modal) {
            if (show) {
                modal.classList.remove('hidden');
            } else {
                modal.classList.add('hidden');
            }
        }
    }

    renderTechniques() {
        const grid = document.getElementById('techniquesGrid');
        if (!grid) return;
        
        grid.innerHTML = this.techniques.map(technique => `
            <div class="technique-card">
                <div class="technique-card__header">
                    <h3 class="technique-card__title">${technique.name}</h3>
                    <p class="technique-card__description">${technique.description}</p>
                </div>
                
                <div class="technique-card__section technique-card--advantages">
                    <h4>Advantages</h4>
                    <ul class="technique-card__list">
                        ${technique.advantages.map(adv => `<li>${adv}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="technique-card__section technique-card--disadvantages">
                    <h4>Disadvantages</h4>
                    <ul class="technique-card__list">
                        ${technique.disadvantages.map(dis => `<li>${dis}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="technique-card__section">
                    <h4>Use Case</h4>
                    <p>${technique.useCase}</p>
                </div>
            </div>
        `).join('');
    }

    renderExamples() {
        const grid = document.getElementById('examplesGrid');
        const categoryFilter = document.getElementById('categoryFilter');
        
        if (!grid || !categoryFilter) return;
        
        // Populate category filter
        categoryFilter.innerHTML = '<option value="">All Categories</option>' +
            this.categories.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('');
        
        // Render categories and examples
        grid.innerHTML = this.categories.map(category => `
            <div class="category-section" data-category="${category.name}">
                <div class="category-header">
                    <span class="category-icon">${category.icon}</span>
                    <h3 class="category-title">${category.name}</h3>
                </div>
                <div class="category-commands">
                    ${category.commands.map(cmd => `
                        <div class="command-example" onclick="app.loadExample('${cmd.replace(/'/g, "\\'")}')">
                            <div class="command-example__text">${cmd}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    loadExample(command) {
        console.log(`Loading example: ${command}`);
        this.switchTab('translator');
        
        const inputField = document.getElementById('inputText');
        const directionField = document.getElementById('languageDirection');
        
        if (inputField) inputField.value = command;
        if (directionField) directionField.value = 'en-es';
        
        this.onLanguageDirectionChange();
        this.updateCharCounter();
        
        // Auto-translate after a brief delay
        setTimeout(() => {
            this.translate();
        }, 500);
    }

    filterExamples(searchTerm) {
        const examples = document.querySelectorAll('.command-example');
        const sections = document.querySelectorAll('.category-section');
        
        examples.forEach(example => {
            const text = example.textContent.toLowerCase();
            const matches = text.includes(searchTerm.toLowerCase());
            example.style.display = matches ? 'block' : 'none';
        });
        
        sections.forEach(section => {
            const visibleExamples = section.querySelectorAll('.command-example:not([style*="display: none"])');
            section.style.display = visibleExamples.length > 0 ? 'block' : 'none';
        });
    }

    filterByCategory(categoryName) {
        const sections = document.querySelectorAll('.category-section');
        
        sections.forEach(section => {
            if (!categoryName || section.dataset.category === categoryName) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
    }

    populateTechniqueSelectors() {
        const technique1 = document.getElementById('technique1');
        const technique2 = document.getElementById('technique2');
        
        if (!technique1 || !technique2) return;
        
        const options = this.techniques.map(tech => 
            `<option value="${tech.name}">${tech.name}</option>`
        ).join('');
        
        technique1.innerHTML = '<option value="">Select first technique...</option>' + options;
        technique2.innerHTML = '<option value="">Select second technique...</option>' + options;
    }

    updateComparison() {
        const tech1Name = document.getElementById('technique1')?.value;
        const tech2Name = document.getElementById('technique2')?.value;
        const result = document.getElementById('comparisonResult');
        
        if (!result || !tech1Name || !tech2Name) {
            if (result) result.innerHTML = '';
            return;
        }
        
        const tech1 = this.techniques.find(t => t.name === tech1Name);
        const tech2 = this.techniques.find(t => t.name === tech2Name);
        
        if (!tech1 || !tech2) return;
        
        result.innerHTML = `
            <div class="comparison-item">
                <h4>${tech1.name}</h4>
                <p><strong>Description:</strong> ${tech1.description}</p>
                <p><strong>Use Case:</strong> ${tech1.useCase}</p>
                <p><strong>Advantages:</strong> ${tech1.advantages.length} key benefits</p>
                <p><strong>Disadvantages:</strong> ${tech1.disadvantages.length} limitations</p>
            </div>
            <div class="comparison-item">
                <h4>${tech2.name}</h4>
                <p><strong>Description:</strong> ${tech2.description}</p>
                <p><strong>Use Case:</strong> ${tech2.useCase}</p>
                <p><strong>Advantages:</strong> ${tech2.advantages.length} key benefits</p>
                <p><strong>Disadvantages:</strong> ${tech2.disadvantages.length} limitations</p>
            </div>
        `;
    }
}

// Initialize the application when DOM is ready
let app;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        app = new AICommandTranslator();
    });
} else {
    app = new AICommandTranslator();
}