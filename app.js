// Enhanced Base Solver Class with multi-method support
class BaseSolver {
    constructor() {
        this.methods = [];
        this.solutionStrategies = {};
        this.userVariables = new Set();
    }
    
    validateInput(input) {
        return true;
    }
    
    getInvalidInputMessage(input) {
        return "Invalid input for this solver. Please provide a valid mathematical problem.";
    }
    
    extractVariables(input) {
        // Extract all variables from the input (letters that appear in mathematical context)
        const variables = new Set();
        const variableRegex = /([a-zA-Z])(?=[^a-zA-Z]|$)/g;
        let match;
        
        while ((match = variableRegex.exec(input)) !== null) {
            variables.add(match[1]);
        }
        
        this.userVariables = variables;
        return variables;
    }
    
    solve(input) {
        this.extractVariables(input);
        
        // Try different solution methods until one works
        for (const [methodName, strategy] of Object.entries(this.solutionStrategies)) {
            if (strategy.canApply(input)) {
                return this.getMultiMethodSolution(input, methodName, strategy);
            }
        }
        return "No solution method could be applied to this problem.";
    }
    
    getMultiMethodSolution(input, methodName, strategy) {
        const steps = strategy.solve(input);
        let solution = `<h3>Solution Using ${methodName} Method:</h3>\n\n`;
        
        // Display variables being used
        if (this.userVariables.size > 0) {
            solution += `<p><strong>Variables used:</strong> ${Array.from(this.userVariables).join(', ')}</p>\n\n`;
        }
        
        steps.forEach((step, index) => {
            solution += `<div class="solution-step">`;
            solution += `<p><strong>Step ${index + 1}:</strong> ${step.description}</p>\n\n`;
            
            if (step.latex) {
                solution += `<div class="latex-expression">$${step.latex}$</div>\n\n`;
            }
            
            if (step.explanation) {
                solution += `<p class="step-explanation">${step.explanation}</p>\n\n`;
            }
            
            solution += `</div>`;
        });
        
        // Add alternative methods if available
        const altMethods = this.getAlternativeMethods(input, methodName);
        if (altMethods.length > 0) {
            solution += `<h3>Alternative Approaches:</h3>\n\n`;
            solution += `<p>This problem can also be solved using: ${altMethods.join(', ')}. `;
            solution += `Try changing the method by specifying it in your question.</p>\n\n`;
        }
        
        // Add action buttons
        solution += this.getActionButtons();
        
        return solution;
    }
    
    getActionButtons() {
        return `
        <div class="action-buttons">
            <button class="copy-button" title="Copy solution">
                <svg class="icon" viewBox="0 0 24 24">
                    <path d="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z"/>
                </svg>
            </button>
            <button class="read-button" title="Read aloud">
                <svg class="icon" viewBox="0 0 24 24">
                    <path d="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z"/>
                </svg>
            </button>
            <button class="edit-button" title="Edit response">
                <svg class="icon" viewBox="0 0 24 24">
                    <path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"/>
                </svg>
            </button>
        </div>
        `;
    }
    
    getAlternativeMethods(input, currentMethod) {
        return Object.keys(this.solutionStrategies)
            .filter(m => m !== currentMethod && this.solutionStrategies[m].canApply(input));
    }

    convertToLatex(text) {
        // Enhanced conversion with support for user-defined variables
        let latex = text
            .replace(/\^(\d+)/g, '^{$1}')
            .replace(/\^\(([^)]+)\)/g, '^{$1}')
            .replace(/\b(sin|cos|tan|log|ln|exp|sum|prod|int|lim|gcd|lcm)\b/g, '\\$1')
            .replace(/\/([^\/]+)\/([^\/]+)/g, '\\frac{$1}{$2}')
            .replace(/sqrt\(([^)]+)\)/g, '\\sqrt{$1}')
            .replace(/([a-zA-Z]+)\(([^)]+)\)/g, '\\text{$1}($2)')
            .replace(/\*/g, '\\times')
            .replace(/>=/g, '\\geq')
            .replace(/<=/g, '\\leq')
            .replace(/!=/g, '\\neq')
            .replace(/sum from (.*?) to (.*?) of (.*)/g, '\\sum_{$1}^{$2} $3')
            .replace(/integral from (.*?) to (.*?) of (.*)/g, '\\int_{$1}^{$2} $3 \\, dx')
            .replace(/limit as (.*?) approaches (.*?) of (.*)/g, '\\lim_{$1 \\to $2} $3');
        
        // Preserve user variables (don't convert them to text)
        this.userVariables.forEach(variable => {
            const regex = new RegExp(`\\b${variable}\\b`, 'g');
            latex = latex.replace(regex, variable);
        });
        
        return latex;
    }
}

// Greeting Handler with example cards
class GreetingHandler {
    static greetings = [
        "Hello! I'm your advanced math solver assistant. How can I help you today?",
        "Hi there! Ready to solve some complex math problems?",
        "Greetings! I can solve problems using multiple methods. What would you like to solve?",
        "Welcome to Enhanced Math Solver! I offer multiple solution approaches. What's your problem?",
        "Hello! I can provide different ways to solve your math problems. What do you need help with?"
    ];
    
    static exampleCards = {
        sets: [
            "A = {1, 2, 3}, B = {2, 3, 4}. Find A ∪ B",
            "Prove that A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)",
            "Find the power set of {x, y, z}"
        ],
        induction: [
            "Prove by induction that 1 + 2 + ... + n = n(n+1)/2",
            "Show that 3 divides n³ - n for all n ≥ 1 using induction",
            "Prove that Fₙ < 2ⁿ where Fₙ is the nth Fibonacci number"
        ],
        functions: [
            "Is f(x) = x² injective? What about surjective?",
            "Find the inverse of f(x) = (2x + 3)/(x - 1)",
            "What is the composition of f(x) = x² and g(x) = √x?"
        ],
        relations: [
            "Is R = {(1,1), (2,2), (1,2)} reflexive? symmetric? transitive?",
            "Find the transitive closure of {(1,2), (2,3), (3,4)}",
            "Show that 'divides' is a partial order on ℕ"
        ],
        logic: [
            "Is (p ∧ q) → p a tautology? Use truth tables",
            "Prove that ¬(p ∨ q) ≡ ¬p ∧ ¬q using natural deduction",
            "Convert (p → q) ∧ (q → r) to conjunctive normal form"
        ]
    };
    
    static isGreeting(text) {
        const greetings = [
            'hello', 'hi', 'hey', 'greetings', 
            'good morning', 'good afternoon', 'good evening'
        ];
        return greetings.some(g => text.toLowerCase().includes(g));
    }
    
    static getRandomGreeting() {
        return this.greetings[Math.floor(Math.random() * this.greetings.length)];
    }
    
    static getExampleCards(solverType) {
        const examples = this.exampleCards[solverType] || [];
        if (examples.length === 0) return '';
        
        const randomExamples = [];
        while (randomExamples.length < 3 && examples.length > 0) {
            const randomIndex = Math.floor(Math.random() * examples.length);
            randomExamples.push(examples[randomIndex]);
            examples.splice(randomIndex, 1);
        }
        
        let cardsHtml = '<div class="example-cards-container">';
        cardsHtml += '<h3>Try these examples:</h3>';
        cardsHtml += '<div class="example-cards">';
        
        randomExamples.forEach(example => {
            cardsHtml += `
            <div class="example-card">
                <p>${example}</p>
                <button class="use-example">Use</button>
            </div>
            `;
        });
        
        cardsHtml += '</div></div>';
        return cardsHtml;
    }
}

// Enhanced LaTeX Renderer with copy functionality
class LatexRenderer {
    static render(text) {
        // First handle the copy, read, and edit buttons
        const buttonHtml = text.match(/<div class="action-buttons">.*?<\/div>/s);
        const mainContent = buttonHtml ? text.replace(buttonHtml[0], '') : text;
        
        let html = mainContent
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>');
        
        // Handle LaTeX expressions
        html = html.replace(/\$(.*?)\$/g, (match, latex) => {
            return `<span class="latex-inline">\\(${latex}\\)</span>`;
        });
        
        html = html.replace(/\$\$(.*?)\$\$/g, (match, latex) => {
            return `<div class="latex-display">\\[${latex}\\]</div>`;
        });
        
        // Add back the buttons if they existed
        if (buttonHtml) {
            html += buttonHtml[0];
        }
        
        return html;
    }
    
    static renderForPdf(text) {
        // Convert LaTeX to plain text with minimal formatting for PDF
        let pdfText = text
            .replace(/\$(.*?)\$/g, (match, latex) => latex)
            .replace(/\$\$(.*?)\$\$/g, (match, latex) => `\n${latex}\n`)
            .replace(/<br>/g, '\n')
            .replace(/<[^>]+>/g, '') // Remove all HTML tags
            .replace(/&nbsp;/g, ' ')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&');
            
        return pdfText;
    }
}

// Enhanced OCR Processor using Tesseract.js
class OCRProcessor {
    static async extractTextFromImage(file) {
        try {
            this.showOCRProgress();
            const { data: { text } } = await Tesseract.recognize(
                file,
                'eng',
                { 
                    logger: m => console.log(m),
                    tessedit_char_whitelist: '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ(){}[]+-=*/^<>≤≥≠¬∧∨→↔∀∃∈∉⊆⊂∪∩,.;:!?πθαβγσφω'
                }
            );
            this.hideOCRProgress();
            return text.trim();
        } catch (error) {
            this.hideOCRProgress();
            console.error("OCR Error:", error);
            throw error;
        }
    }
    
    static showOCRProgress() {
        const progress = document.createElement('div');
        progress.id = 'ocr-progress';
        progress.innerHTML = 'Processing image... <progress></progress>';
        document.body.appendChild(progress);
    }
    
    static hideOCRProgress() {
        const progress = document.getElementById('ocr-progress');
        if (progress) progress.remove();
    }
}

// Enhanced Set Solver with multiple methods
class SetSolver extends BaseSolver {
    constructor() {
        super();
        this.solutionStrategies = {
            'Direct Calculation': {
                canApply: input => this.isSimpleSetOperation(input),
                solve: input => this.solveDirectCalculation(input)
            },
            'Venn Diagram': {
                canApply: input => this.hasTwoOrThreeSets(input),
                solve: input => this.solveWithVennDiagram(input)
            },
            'Membership Table': {
                canApply: input => this.isComplexOperation(input),
                solve: input => this.solveWithMembershipTable(input)
            },
            'Algebraic Proof': {
                canApply: input => this.isSetIdentity(input),
                solve: input => this.solveWithAlgebraicProof(input)
            },
            'Cartesian Product': {
                canApply: input => this.isCartesianProduct(input),
                solve: input => this.solveCartesianProduct(input)
            },
            'Power Set': {
                canApply: input => this.isPowerSetProblem(input),
                solve: input => this.solvePowerSet(input)
            }
        };
    }
    
    validateInput(input) {
        return /[A-Za-z]\s*=\s*\{.*\}|[A-Za-z]\s*[∩∪\\^]\s*[A-Za-z]|set|element|member|subset|cardinality/i.test(input);
    }
    
    getInvalidInputMessage(input) {
        if (GreetingHandler.isGreeting(input)) {
            return "Hello! For set problems, provide something like: A = {1, 2, 3}, B = {2, 3, 4}. Then ask for A ∪ B or 'Is A ⊆ B?'";
        }
        return `"${input}" doesn't appear to be a set problem. Try: "A ∩ B" or "Prove that A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)"`;
    }
    
    // Helper methods
    parseSets(input) {
        const setRegex = /([A-Za-z])\s*=\s*\{([^}]*)\}/g;
        const sets = {};
        let match;
        
        while ((match = setRegex.exec(input)) !== null) {
            const elements = match[2].split(',').map(e => e.trim()).filter(e => e);
            sets[match[1]] = new Set(elements);
        }
        
        // Also look for operations between sets without explicit definitions
        const operationRegex = /([A-Za-z])\s*([∩∪\\^])\s*([A-Za-z])/;
        const opMatch = input.match(operationRegex);
        if (opMatch && !sets[opMatch[1]]) {
            sets[opMatch[1]] = new Set(['a', 'b', 'c']); // Default set
        }
        if (opMatch && !sets[opMatch[3]]) {
            sets[opMatch[3]] = new Set(['b', 'c', 'd']); // Default set
        }
        
        return sets;
    }
    
    detectOperation(input) {
        if (input.includes('∪') || input.includes('union')) return 'union';
        if (input.includes('∩') || input.includes('intersection')) return 'intersection';
        if (input.includes('\\') || input.includes('difference')) return 'difference';
        if (input.includes('^c') || input.includes('complement')) return 'complement';
        if (input.includes('×') || input.includes('cartesian')) return 'cartesian';
        if (input.includes('P(') || input.includes('power set')) return 'powerset';
        if (input.includes('⊆') || input.includes('subset')) return 'subset';
        if (input.includes('∈') || input.includes('element of')) return 'element';
        return null;
    }
    
    // Solution methods
    isSimpleSetOperation(input) {
        return /[A-Za-z]\s*[∩∪\\^]\s*[A-Za-z]/.test(input);
    }
    
    hasTwoOrThreeSets(input) {
        const sets = this.parseSets(input);
        return Object.keys(sets).length === 2 || Object.keys(sets).length === 3;
    }
    
    isComplexOperation(input) {
        return /\(.*[∩∪].*\)/.test(input);
    }
    
    isSetIdentity(input) {
        return /prove|show|identity|equals|=/i.test(input);
    }
    
    isCartesianProduct(input) {
        return /×|cartesian/i.test(input);
    }
    
    isPowerSetProblem(input) {
        return /P\(|power set/i.test(input);
    }
    
    solveDirectCalculation(input) {
        const sets = this.parseSets(input);
        const operation = this.detectOperation(input);
        const steps = [];
        
        steps.push({
            description: "Identified Sets",
            latex: Object.entries(sets).map(([name, set]) => 
                `${name} = \\{${Array.from(set).join(', ')}\\}`).join('\\\\'),
            explanation: "These are the sets we'll work with."
        });
        
        if (operation === 'union') {
            const setNames = Object.keys(sets);
            if (setNames.length >= 2) {
                const result = new Set([...sets[setNames[0]], ...sets[setNames[1]]]);
                steps.push({
                    description: "Union Operation",
                    latex: `${setNames[0]} \\cup ${setNames[1]} = \\{${Array.from(result).join(', ')}\\}`,
                    explanation: "The union contains all elements from both sets."
                });
            }
        }
        else if (operation === 'intersection') {
            const setNames = Object.keys(sets);
            if (setNames.length >= 2) {
                const result = new Set([...sets[setNames[0]]].filter(x => sets[setNames[1]].has(x)));
                steps.push({
                    description: "Intersection Operation",
                    latex: `${setNames[0]} \\cap ${setNames[1]} = \\{${Array.from(result).join(', ')}\\}`,
                    explanation: "The intersection contains elements common to both sets."
                });
            }
        }
        else if (operation === 'difference') {
            const setNames = Object.keys(sets);
            if (setNames.length >= 2) {
                const result = new Set([...sets[setNames[0]]].filter(x => !sets[setNames[1]].has(x)));
                steps.push({
                    description: "Set Difference Operation",
                    latex: `${setNames[0]} \\setminus ${setNames[1]} = \\{${Array.from(result).join(', ')}\\}`,
                    explanation: "The difference contains elements in the first set that are not in the second set."
                });
            }
        }
        else if (operation === 'subset') {
            const setNames = Object.keys(sets);
            if (setNames.length >= 2) {
                const isSubset = [...sets[setNames[0]]].every(x => sets[setNames[1]].has(x));
                steps.push({
                    description: "Subset Verification",
                    latex: `${setNames[0]} \\subseteq ${setNames[1]} \\text{ is ${isSubset ? 'true' : 'false'}}`,
                    explanation: isSubset ? 
                        "All elements of the first set are present in the second set." : 
                        "Not all elements of the first set are present in the second set."
                });
            }
        }
        else if (operation === 'element') {
            const element = input.match(/(\d+|[a-zA-Z])\s*∈/i)?.[1];
            if (element) {
                const setNames = Object.keys(sets);
                if (setNames.length > 0) {
                    const inSet = sets[setNames[0]].has(element);
                    steps.push({
                        description: "Element Verification",
                        latex: `${element} \\in ${setNames[0]} \\text{ is ${inSet ? 'true' : 'false'}}`,
                        explanation: inSet ? 
                            `The element ${element} is present in set ${setNames[0]}.` : 
                            `The element ${element} is not in set ${setNames[0]}.`
                    });
                }
            }
        }
        
        return steps;
    }
    
    solveWithVennDiagram(input) {
        const sets = this.parseSets(input);
        const steps = [];
        
        steps.push({
            description: "Venn Diagram Approach",
            latex: `\\text{Drawing Venn diagram for sets: } ${Object.keys(sets).join(', ')}`,
            explanation: "Visualizing the problem with Venn diagrams can help understand the relationships."
        });
        
        if (Object.keys(sets).length === 2) {
            const setNames = Object.keys(sets);
            steps.push({
                description: "Two-Set Venn Diagram",
                latex: `\\text{Two overlapping circles representing } ${setNames[0]} \\text{ and } ${setNames[1]}`,
                explanation: "The overlapping area represents the intersection, while the entire area of both circles represents the union."
            });
            
            const unionSize = new Set([...sets[setNames[0]], ...sets[setNames[1]]]).size;
            const intersectionSize = new Set([...sets[setNames[0]]].filter(x => sets[setNames[1]].has(x))).size;
            const aOnly = sets[setNames[0]].size - intersectionSize;
            const bOnly = sets[setNames[1]].size - intersectionSize;
            
            steps.push({
                description: "Cardinality Calculation",
                latex: `|${setNames[0]}| = ${sets[setNames[0]].size}, |${setNames[1]}| = ${sets[setNames[1]].size}, |${setNames[0]} \\cap ${setNames[1]}| = ${intersectionSize}, |${setNames[0]} \\cup ${setNames[1]}| = ${unionSize}`,
                explanation: `Breakdown: ${aOnly} elements in ${setNames[0]} only, ${bOnly} in ${setNames[1]} only, and ${intersectionSize} in both.`
            });
        }
        else if (Object.keys(sets).length === 3) {
            const setNames = Object.keys(sets);
            steps.push({
                description: "Three-Set Venn Diagram",
                latex: `\\text{Three mutually overlapping circles representing } ${setNames[0]}, ${setNames[1]}, \\text{ and } ${setNames[2]}`,
                explanation: "This creates 8 distinct regions showing all possible intersections."
            });
            
            // Calculate all possible intersections
            const a = sets[setNames[0]], b = sets[setNames[1]], c = sets[setNames[2]];
            const aOnly = [...a].filter(x => !b.has(x) && !c.has(x)).length;
            const bOnly = [...b].filter(x => !a.has(x) && !c.has(x)).length;
            const cOnly = [...c].filter(x => !a.has(x) && !b.has(x)).length;
            const abOnly = [...a].filter(x => b.has(x) && !c.has(x)).length;
            const acOnly = [...a].filter(x => c.has(x) && !b.has(x)).length;
            const bcOnly = [...b].filter(x => c.has(x) && !a.has(x)).length;
            const abc = [...a].filter(x => b.has(x) && c.has(x)).length;
            
            steps.push({
                description: "Detailed Cardinality Analysis",
                latex: `\\begin{array}{l}
                    \\text{${setNames[0]} only: } ${aOnly} \\\\
                    \\text{${setNames[1]} only: } ${bOnly} \\\\
                    \\text{${setNames[2]} only: } ${cOnly} \\\\
                    \\text{${setNames[0]}∩${setNames[1]} only: } ${abOnly} \\\\
                    \\text{${setNames[0]}∩${setNames[2]} only: } ${acOnly} \\\\
                    \\text{${setNames[1]}∩${setNames[2]} only: } ${bcOnly} \\\\
                    \\text{${setNames[0]}∩${setNames[1]}∩${setNames[2]}: } ${abc}
                \\end{array}`,
                explanation: "Breakdown of elements in each region of the Venn diagram."
            });
        }
        
        return steps;
    }
    
    solveWithMembershipTable(input) {
        const sets = this.parseSets(input);
        const operation = this.detectOperation(input);
        const steps = [];
        
        steps.push({
            description: "Membership Table Approach",
            latex: `\\text{Analyzing } ${input}`,
            explanation: "We'll examine all possible membership combinations."
        });
        
        if (operation === 'union') {
            const setNames = Object.keys(sets);
            if (setNames.length >= 2) {
                steps.push({
                    description: "Membership Table for Union",
                    latex: `\\begin{array}{cc|c} ${setNames[0]} & ${setNames[1]} & ${setNames[0]} \\cup ${setNames[1]} \\\\ \\hline 0 & 0 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\\\ 1 & 1 & 1 \\end{array}`,
                    explanation: "Union is true when an element is in either set (or both)."
                });
            }
        }
        else if (operation === 'intersection') {
            const setNames = Object.keys(sets);
            if (setNames.length >= 2) {
                steps.push({
                    description: "Membership Table for Intersection",
                    latex: `\\begin{array}{cc|c} ${setNames[0]} & ${setNames[1]} & ${setNames[0]} \\cap ${setNames[1]} \\\\ \\hline 0 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 1 & 0 & 0 \\\\ 1 & 1 & 1 \\end{array}`,
                    explanation: "Intersection is only true when an element is in both sets."
                });
            }
        }
        else if (operation === 'difference') {
            const setNames = Object.keys(sets);
            if (setNames.length >= 2) {
                steps.push({
                    description: "Membership Table for Set Difference",
                    latex: `\\begin{array}{cc|c} ${setNames[0]} & ${setNames[1]} & ${setNames[0]} \\setminus ${setNames[1]} \\\\ \\hline 0 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 1 & 0 & 1 \\\\ 1 & 1 & 0 \\end{array}`,
                    explanation: "Difference is true when an element is in the first set but not the second."
                });
            }
        }
        
        return steps;
    }
    
    solveWithAlgebraicProof(input) {
        const sets = this.parseSets(input);
        const steps = [];
        
        steps.push({
            description: "Algebraic Proof Approach",
            latex: `\\text{Proving } ${input}`,
            explanation: "We'll use set algebra identities to prove this statement."
        });
        
        if (input.includes("∪") && input.includes("∩") && input.includes("=")) {
            const parts = input.split("=");
            if (parts.length === 2) {
                const left = parts[0].trim();
                const right = parts[1].trim();
                
                steps.push({
                    description: "Distributive Law Application",
                    latex: `\\text{Apply distributive law to } ${left}`,
                    explanation: "The distributive law states that A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)"
                });
                
                steps.push({
                    description: "Proof Steps",
                    latex: `\\begin{aligned}
                        ${left} &= ${right} \\\\
                        &= \\text{(apply set identities)}
                    \\end{aligned}`,
                    explanation: "We transform the left side to match the right side using set identities."
                });
            }
        }
        else if (input.includes("De Morgan") || input.includes("complement")) {
            steps.push({
                description: "De Morgan's Laws for Sets",
                latex: `\\begin{aligned}
                    (A \\cup B)^c &= A^c \\cap B^c \\\\
                    (A \\cap B)^c &= A^c \\cup B^c
                \\end{aligned}`,
                explanation: "De Morgan's laws relate complements of unions and intersections."
            });
            
            steps.push({
                description: "Proof of First Law",
                latex: `\\begin{aligned}
                    x \\in (A \\cup B)^c &\\Leftrightarrow x \\notin A \\cup B \\\\
                    &\\Leftrightarrow x \\notin A \\land x \\notin B \\\\
                    &\\Leftrightarrow x \\in A^c \\land x \\in B^c \\\\
                    &\\Leftrightarrow x \\in A^c \\cap B^c
                \\end{aligned}`,
                explanation: "Step-by-step proof of the first De Morgan's law."
            });
        }
        
        return steps;
    }
    
    solveCartesianProduct(input) {
        const sets = this.parseSets(input);
        const steps = [];
        
        if (Object.keys(sets).length >= 2) {
            const setNames = Object.keys(sets);
            steps.push({
                description: "Cartesian Product Calculation",
                latex: `${setNames[0]} = \\{${Array.from(sets[setNames[0]]).join(', ')}\\}, ${setNames[1]} = \\{${Array.from(sets[setNames[1]]).join(', ')}\\}`,
                explanation: "Given sets for Cartesian product"
            });
            
            const product = [];
            for (const a of sets[setNames[0]]) {
                for (const b of sets[setNames[1]]) {
                    product.push(`(${a}, ${b})`);
                }
            }
            
            steps.push({
                description: "Result of Cartesian Product",
                latex: `${setNames[0]} \\times ${setNames[1]} = \\{${product.join(', ')}\\}`,
                explanation: `The Cartesian product contains ${product.length} ordered pairs.`
            });
        }
        
        return steps;
    }
    
    solvePowerSet(input) {
        const sets = this.parseSets(input);
        const steps = [];
        
        if (Object.keys(sets).length > 0) {
            const setNames = Object.keys(sets);
            steps.push({
                description: "Power Set Calculation",
                latex: `S = \\{${Array.from(sets[setNames[0]]).join(', ')}\\}`,
                explanation: "Given set for power set calculation"
            });
            
            const elements = Array.from(sets[setNames[0]]);
            const powerSet = this.generatePowerSet(elements);
            
            steps.push({
                description: "Power Set Elements",
                latex: `\\mathcal{P}(S) = \\{${powerSet.map(subset => `\\{${subset.join(', ')}\\}`).join(', ')}\\}`,
                explanation: `The power set contains ${powerSet.length} subsets.`
            });
        }
        
        return steps;
    }
    
    generatePowerSet(elements) {
        const result = [[]];
        for (const el of elements) {
            const length = result.length;
            for (let i = 0; i < length; i++) {
                const newSubset = [...result[i], el];
                result.push(newSubset);
            }
        }
        return result;
    }
}

// Enhanced Induction Solver with multiple methods
class InductionSolver extends BaseSolver {
    constructor() {
        super();
        this.solutionStrategies = {
            'Simple Induction': {
                canApply: input => this.isSimpleInduction(input),
                solve: input => this.solveSimpleInduction(input)
            },
            'Strong Induction': {
                canApply: input => this.isStrongInduction(input),
                solve: input => this.solveStrongInduction(input)
            },
            'Structural Induction': {
                canApply: input => this.isStructuralInduction(input),
                solve: input => this.solveStructuralInduction(input)
            },
            'Recursive Relation': {
                canApply: input => this.isRecursiveProblem(input),
                solve: input => this.solveRecursiveRelation(input)
            },
            'Double Induction': {
                canApply: input => this.isDoubleInduction(input),
                solve: input => this.solveDoubleInduction(input)
            },
            'Transfinite Induction': {
                canApply: input => this.isTransfiniteInduction(input),
                solve: input => this.solveTransfiniteInduction(input)
            }
        };
    }
    
    validateInput(input) {
        return /prove|show|induction|∀n|P\([a-zA-Z]\)|base case|inductive step/i.test(input) ||
               /P\(0\)|P\(1\)|P\([a-zA-Z]\+1\)/.test(input);
    }

    getInvalidInputMessage(input) {
        if (GreetingHandler.isGreeting(input)) {
            return "Hello! To use mathematical induction, provide a statement like: 'Prove that 1 + 2 + ... + n = n(n+1)/2'";
        }
        return `"${input}" doesn't appear to be an induction problem. Try: "Prove by induction that 3 divides n^3 - n for all n ≥ 1"`;
    }
    
    // Helper methods
    extractStatement(input) {
        const matches = input.match(/prove (.*?) for all|show (.*?) holds|that (.*?) is true/i);
        const statement = matches ? matches[1] || matches[2] || matches[3] : input;
        const variable = this.detectVariable(statement);
        
        return {
            text: statement,
            latex: this.convertToLatex(statement),
            baseValue: this.detectBaseValue(statement),
            variable: variable || 'n'
        };
    }
    
    detectBaseValue(statement) {
        const match = statement.match(/for all [a-zA-Z] ≥ (\d+)|[a-zA-Z] ≥ (\d+)/i);
        return match ? match[1] || match[2] || 1 : 1;
    }
    
    detectVariable(statement) {
        const match = statement.match(/for all ([a-zA-Z])|∀([a-zA-Z])|P\(([a-zA-Z])\)/i);
        return match ? match[1] || match[2] || match[3] : null;
    }
    
    // Solution methods
    isSimpleInduction(input) {
        return /prove|show.*?for all.*?[a-zA-Z]/i.test(input) && !/(strong|structural|recursive|double|transfinite)/i.test(input);
    }
    
    isStrongInduction(input) {
        return /strong induction/i.test(input) || /assume.*?for all.*?≤/i.test(input);
    }
    
    isStructuralInduction(input) {
        return /structural induction/i.test(input) || /recursive.*?structure/i.test(input);
    }
    
    isRecursiveProblem(input) {
        return /recursive|recurrence|f\([a-zA-Z]\)\s*=\s*f\([a-zA-Z][^)]*\)/i.test(input);
    }
    
    isDoubleInduction(input) {
        return /double induction|two variables|induction.*?on.*?and/i.test(input);
    }
    
    isTransfiniteInduction(input) {
        return /transfinite|ordinal|well-ordered/i.test(input);
    }
    
    solveSimpleInduction(input) {
        const statement = this.extractStatement(input);
        const steps = [];
        
        steps.push({
            description: "Statement to Prove",
            latex: `\\text{Prove } ${statement.latex} \\text{ for all } ${statement.variable} \\geq ${statement.baseValue}`,
            explanation: "This is the statement we'll prove using mathematical induction."
        });
        
        steps.push({
            description: "Base Case Verification",
            latex: `P(${statement.baseValue}): ${statement.latex.replace(new RegExp(statement.variable, 'g'), statement.baseValue)}`,
            explanation: `We verify the statement holds for the smallest value (${statement.variable} = ${statement.baseValue}).`
        });
        
        steps.push({
            description: "Inductive Hypothesis",
            latex: `\\text{Assume } P(k): ${statement.latex.replace(new RegExp(statement.variable, 'g'), 'k')} \\text{ holds for some } k \\geq ${statement.baseValue}.`,
            explanation: "Assume the statement holds for some arbitrary case."
        });
        
        steps.push({
            description: "Inductive Step",
            latex: `\\text{Show } P(k+1): ${statement.latex.replace(new RegExp(statement.variable, 'g'), 'k+1')} \\text{ follows from } P(k).`,
            explanation: "Show that if it holds for n = k, then it must hold for n = k+1."
        });
        
        steps.push({
            description: "Conclusion",
            latex: `\\text{By the principle of mathematical induction, } ${statement.latex} \\text{ holds for all } ${statement.variable} \\geq ${statement.baseValue}.`,
            explanation: "Having verified both the base case and inductive step, we conclude the statement is true."
        });
        
        return steps;
    }
    
    solveStrongInduction(input) {
        const statement = this.extractStatement(input);
        const steps = [];
        
        steps.push({
            description: "Statement to Prove",
            latex: `\\text{Prove } ${statement.latex} \\text{ for all } ${statement.variable} \\geq ${statement.baseValue}`,
            explanation: "This is the statement we'll prove using strong induction."
        });
        
        steps.push({
            description: "Base Case Verification",
            latex: `P(${statement.baseValue}): ${statement.latex.replace(new RegExp(statement.variable, 'g'), statement.baseValue)}`,
            explanation: `We verify the statement holds for the initial value (${statement.variable} = ${statement.baseValue}).`
        });
        
        steps.push({
            description: "Strong Inductive Hypothesis",
            latex: `\\text{Assume } P(m) \\text{ holds for all } ${statement.baseValue} \\leq m \\leq k.`,
            explanation: "Assume the statement holds for all values up to k (stronger assumption than simple induction)."
        });
        
        steps.push({
            description: "Inductive Step",
            latex: `\\text{Show } P(k+1) \\text{ follows from } P(m) \\text{ for } m \\leq k.`,
            explanation: "Show it holds for k+1 using the stronger assumption that it holds for all previous values."
        });
        
        steps.push({
            description: "Conclusion",
            latex: `\\text{By strong induction, } ${statement.latex} \\text{ holds for all } ${statement.variable} \\geq ${statement.baseValue}.`,
            explanation: "The statement is proven for all values."
        });
        
        return steps;
    }
    
    solveStructuralInduction(input) {
        const steps = [];
        
        steps.push({
            description: "Structural Induction Approach",
            latex: `\\text{Proving property of recursively defined structure}`,
            explanation: "We'll verify the property holds for base structures and is preserved by construction rules."
        });
        
        if (input.includes("binary tree") || input.includes("tree")) {
            steps.push({
                description: "Base Case: Empty Tree",
                latex: `\\text{Verify property holds for empty tree}`,
                explanation: "Check if the property holds for the simplest case."
            });
            
            steps.push({
                description: "Inductive Step: Node Construction",
                latex: `\\text{Assume property holds for left and right subtrees, show it holds for parent node}`,
                explanation: "Show the property is preserved when combining smaller trees."
            });
        }
        else if (input.includes("list") || input.includes("sequence")) {
            steps.push({
                description: "Base Case: Empty List",
                latex: `\\text{Verify property holds for empty list}`,
                explanation: "Check the property for the empty list case."
            });
            
            steps.push({
                description: "Inductive Step: Cons Operation",
                latex: `\\text{Assume property holds for list, show it holds for list with new element added}`,
                explanation: "Show the property is preserved when adding elements."
            });
        }
        else {
            // Generic structural induction
            steps.push({
                description: "Base Case",
                latex: `\\text{Verify property holds for base case(s) of the structure}`,
                explanation: "Check the property for the simplest instances of the structure."
            });
            
            steps.push({
                description: "Inductive Step",
                latex: `\\text{Assume property holds for substructures, show it holds for constructed structure}`,
                explanation: "Show the property is preserved by the construction rules."
            });
        }
        
        steps.push({
            description: "Conclusion",
            latex: `\\text{By structural induction, the property holds for all instances of the structure}`,
            explanation: "The property has been verified for all possible constructions."
        });
        
        return steps;
    }
    
    solveRecursiveRelation(input) {
        const steps = [];
        
        // Extract recursive definition
        const recursiveDef = input.match(/([a-zA-Z]\([a-zA-Z]\)\s*=\s*[^,]+),?\s*([a-zA-Z]\([0-9]+\)\s*=\s*[0-9]+)/i);
        
        if (recursiveDef) {
            steps.push({
                description: "Recursive Definition",
                latex: `${recursiveDef[1]}, ${recursiveDef[2]}`,
                explanation: "This is the recursive definition we'll work with."
            });
            
            steps.push({
                description: "Base Case Verification",
                latex: `\\text{Verify the base case } ${recursiveDef[2]}`,
                explanation: "Check that the base case holds."
            });
            
            steps.push({
                description: "Inductive Hypothesis",
                latex: `\\text{Assume the formula holds for all values up to } k`,
                explanation: "Assume the solution is correct for smaller cases."
            });
            
            steps.push({
                description: "Inductive Step",
                latex: `\\text{Show the formula holds for } k+1 \\text{ using the recursive definition}`,
                explanation: "Use the recursive relation to extend the solution."
            });
        }
        else {
            steps.push({
                description: "Recursive Problem",
                latex: `\\text{Solve the recursive relation}`,
                explanation: "We'll find a closed-form solution to the recurrence."
            });
            
            steps.push({
                description: "Guess-and-Check Method",
                latex: `\\text{Guess a solution form based on the recurrence relation}`,
                explanation: "Common forms include exponential, polynomial, or factorial."
            });
            
            steps.push({
                description: "Verification by Induction",
                latex: `\\text{Verify the guessed solution using mathematical induction}`,
                explanation: "Prove that the guessed solution satisfies the recurrence."
            });
        }
        
        steps.push({
            description: "Conclusion",
            latex: `\\text{By induction, the closed-form solution is valid for all } n \\geq 0`,
            explanation: "The solution has been verified for all cases."
        });
        
        return steps;
    }
    
    solveDoubleInduction(input) {
        const steps = [];
        
        // Try to detect the two variables
        const vars = input.match(/for all ([a-zA-Z]),([a-zA-Z])/i) || 
                     input.match(/P\(([a-zA-Z]),([a-zA-Z])\)/i) ||
                     input.match(/([a-zA-Z]) and ([a-zA-Z])/i);
        
        const var1 = vars ? vars[1] || vars[2] : 'm';
        const var2 = vars ? vars[2] || vars[3] : 'n';
        
        steps.push({
            description: "Double Induction Approach",
            latex: `\\text{Proving statement } P(${var1},${var2}) \\text{ for all } ${var1},${var2} \\geq 0`,
            explanation: "We'll use induction on two variables."
        });
        
        steps.push({
            description: "Base Case: P(0,0)",
            latex: `\\text{Verify } P(0,0) \\text{ holds}`,
            explanation: "Check the statement for the smallest values of both variables."
        });
        
        steps.push({
            description: "First Inductive Step: Fix first variable, induct on second",
            latex: `\\text{Fix } ${var1}=k, \\text{ assume } P(k,${var2}) \\text{ holds, show } P(k,${var2}+1)`,
            explanation: "Inductive step on the second variable while keeping first fixed."
        });
        
        steps.push({
            description: "Second Inductive Step: Fix second variable, induct on first",
            latex: `\\text{Fix } ${var2}=l, \\text{ assume } P(${var1},l) \\text{ holds, show } P(${var1}+1,l)`,
            explanation: "Inductive step on the first variable while keeping second fixed."
        });
        
        steps.push({
            description: "Conclusion",
            latex: `\\text{By double induction, } P(${var1},${var2}) \\text{ holds for all } ${var1},${var2} \\geq 0`,
            explanation: "The statement has been proven for all pairs of values."
        });
        
        return steps;
    }
    
    solveTransfiniteInduction(input) {
        const steps = [];
        
        steps.push({
            description: "Transfinite Induction Approach",
            latex: `\\text{Proving statement } P(\\alpha) \\text{ for all ordinals } \\alpha`,
            explanation: "We'll extend induction to well-ordered sets (ordinals)."
        });
        
        steps.push({
            description: "Base Case: P(0)",
            latex: `\\text{Verify } P(0) \\text{ holds}`,
            explanation: "Check the statement for the smallest ordinal (0)."
        });
        
        steps.push({
            description: "Successor Case",
            latex: `\\text{For successor ordinal } \\alpha+1, \\text{ assume } P(\\alpha) \\text{ and show } P(\\alpha+1)`,
            explanation: "Similar to standard induction for successor ordinals."
        });
        
        steps.push({
            description: "Limit Case",
            latex: `\\text{For limit ordinal } \\lambda, \\text{ assume } P(\\alpha) \\text{ for all } \\alpha < \\lambda \\text{ and show } P(\\lambda)`,
            explanation: "Additional case needed for limit ordinals (no immediate predecessor)."
        });
        
        steps.push({
            description: "Conclusion",
            latex: `\\text{By transfinite induction, } P(\\alpha) \\text{ holds for all ordinals } \\alpha`,
            explanation: "The statement has been proven for the entire well-ordered class of ordinals."
        });
        
        return steps;
    }
}

// Enhanced Function Solver with multiple methods
class FunctionSolver extends BaseSolver {
    constructor() {
        super();
        this.solutionStrategies = {
            'Algebraic Manipulation': {
                canApply: input => this.isAlgebraicFunction(input),
                solve: input => this.solveAlgebraically(input)
            },
            'Graphical Analysis': {
                canApply: input => this.isGraphableFunction(input),
                solve: input => this.solveGraphically(input)
            },
            'Calculus Approach': {
                canApply: input => this.isCalculusProblem(input),
                solve: input => this.solveWithCalculus(input)
            },
            'Numerical Methods': {
                canApply: input => this.isNumericalProblem(input),
                solve: input => this.solveNumerically(input)
            },
            'Matrix Representation': {
                canApply: input => this.isLinearTransformation(input),
                solve: input => this.solveWithMatrix(input)
            },
            'Complex Analysis': {
                canApply: input => this.isComplexFunction(input),
                solve: input => this.solveWithComplexAnalysis(input)
            }
        };
    }
    
    validateInput(input) {
        return /f\(|function|domain|range|injective|bijective|surjective|inverse|composition|map|mapping/i.test(input) ||
               /[a-zA-Z]\([a-zA-Z]\)\s*=/.test(input);
    }
    
    getInvalidInputMessage(input) {
        if (GreetingHandler.isGreeting(input)) {
            return "Hello! For function problems, provide something like: 'Is f(x) = x^2 injective?' or 'What is the composition of f and g?'";
        }
        return `"${input}" doesn't appear to be a function problem. Try: "Find the inverse of f(x) = 2x + 3" or "Is f(x) = x^2 bijective?"`;
    }
    
    // Helper methods
    parseFunction(input) {
        const funcMatch = input.match(/([a-zA-Z])\s*\(([a-zA-Z])\)\s*=\s*(.*)/);
        if (!funcMatch) return null;
        
        return {
            name: funcMatch[1],
            variable: funcMatch[2],
            expression: funcMatch[3],
            latex: `${funcMatch[1]}(${funcMatch[2]}) = ${this.convertToLatex(funcMatch[3])}`
        };
    }
    
    detectFunctionProperty(input) {
        if (/injective|one-to-one/i.test(input)) return 'injective';
        if (/surjective|onto/i.test(input)) return 'surjective';
        if (/bijective/i.test(input)) return 'bijective';
        if (/inverse/i.test(input)) return 'inverse';
        if (/composition/i.test(input)) return 'composition';
        if (/domain/i.test(input)) return 'domain';
        if (/range|codomain/i.test(input)) return 'range';
        if (/derivative|differentiate/i.test(input)) return 'derivative';
        if (/integral|integrate/i.test(input)) return 'integral';
        if (/limit/i.test(input)) return 'limit';
        return null;
    }
    
    // Solution methods
    isAlgebraicFunction(input) {
        return /[a-zA-Z]\([a-zA-Z]\)\s*=/.test(input) && !/graph|plot|draw/i.test(input);
    }
    
    isGraphableFunction(input) {
        return /graph|plot|draw|sketch/i.test(input) || /f\([a-zA-Z]\)\s*=\s*[^,]+(,\s*[a-zA-Z]\s*∈\s*\[[^\]]+\])?/i.test(input);
    }
    
    isCalculusProblem(input) {
        return /derivative|differentiate|integral|integrate|limit|continu|differentiable/i.test(input);
    }
    
    isNumericalProblem(input) {
        return /root|zero|solve|approximate|fixed point|newton|bisection/i.test(input);
    }
    
    isLinearTransformation(input) {
        return /linear|matrix|transformation|map|operator/i.test(input) && /R\^[0-9]/.test(input);
    }
    
    isComplexFunction(input) {
        return /complex|holomorphic|analytic|cauchy|residue/i.test(input) || /f\([a-zA-Z]\)/i.test(input) && /[a-zA-Z]\s*∈\s*C/i.test(input);
    }
    
    solveAlgebraically(input) {
        const func = this.parseFunction(input);
        const property = this.detectFunctionProperty(input);
        const steps = [];
        
        if (func) {
            steps.push({
                description: "Function Definition",
                latex: func.latex,
                explanation: "This is the function we'll analyze."
            });
            
            if (property === 'injective') {
                steps.push({
                    description: "Injective (One-to-One) Check",
                    latex: `\\text{Assume } ${func.name}(a) = ${func.name}(b) \\text{ and show } a = b`,
                    explanation: "A function is injective if different inputs give different outputs."
                });
                
                // Example solution pattern
                steps.push({
                    description: "Proof Approach",
                    latex: `\\begin{aligned}
                        ${func.name}(a) &= ${func.name}(b) \\\\
                        ${func.expression.replace(new RegExp(func.variable, 'g'), 'a')} &= ${func.expression.replace(new RegExp(func.variable, 'g'), 'b')} \\\\
                        \\text{Solve for } a &= b
                    \\end{aligned}`,
                    explanation: "We set the function outputs equal and solve to show inputs must be equal."
                });
            }
            else if (property === 'surjective') {
                steps.push({
                    description: "Surjective (Onto) Check",
                    latex: `\\text{For any } y \\text{ in codomain, find } ${func.variable} \\text{ such that } ${func.name}(${func.variable}) = y`,
                    explanation: "A function is surjective if every element in the codomain is mapped to by some element in the domain."
                });
                
                steps.push({
                    description: "Proof Approach",
                    latex: `\\begin{aligned}
                        y &= ${func.expression} \\\\
                        \\text{Solve for } ${func.variable} \\text{ in terms of } y
                    \\end{aligned}`,
                    explanation: "We try to express the input variable in terms of the output to show every output has a pre-image."
                });
            }
            else if (property === 'bijective') {
                steps.push({
                    description: "Bijective Check",
                    latex: `\\text{Check both injective and surjective properties}`,
                    explanation: "A function is bijective if it is both injective and surjective (one-to-one correspondence)."
                });
            }
            else if (property === 'inverse') {
                steps.push({
                    description: "Finding Inverse Function",
                    latex: `\\text{Solve } y = ${func.expression} \\text{ for } ${func.variable}`,
                    explanation: "To find the inverse, we swap input and output and solve for the original input."
                });
                
                steps.push({
                    description: "Inverse Calculation",
                    latex: `\\begin{aligned}
                        y &= ${func.expression} \\\\
                        \\text{Step-by-step solution for } ${func.variable} \\\\
                        ${func.variable} &= \\text{(expression in terms of y)}
                    \\end{aligned}`,
                    explanation: "We perform algebraic manipulations to isolate the input variable."
                });
                
                steps.push({
                    description: "Final Inverse Function",
                    latex: `${func.name}^{-1}(y) = \\text{(resulting expression)}`,
                    explanation: "The inverse function takes outputs back to their original inputs."
                });
            }
            else if (property === 'composition') {
                const gFunc = input.match(/([a-zA-Z])\(([a-zA-Z])\)\s*=\s*(.*)/);
                if (gFunc) {
                    steps.push({
                        description: "Function Composition",
                        latex: `${func.name} \\circ ${gFunc[1]}(${gFunc[2]}) = ${func.name}(${gFunc[3]}) = ${func.expression.replace(func.variable, `(${gFunc[3]})`)}`,
                        explanation: "Composition means applying one function to the result of another."
                    });
                }
            }
            else if (property === 'domain' || property === 'range') {
                steps.push({
                    description: `${property === 'domain' ? 'Domain' : 'Range'} Analysis`,
                    latex: `\\text{Find all possible ${property === 'domain' ? 'inputs' : 'outputs'} for the function}`,
                    explanation: `The ${property} of a function is the set of all possible ${property === 'domain' ? 'inputs' : 'outputs'}.`
                });
                
                if (func.expression.includes('/')) {
                    steps.push({
                        description: "Denominator Restriction",
                        latex: `\\text{Identify values that make denominator zero}`,
                        explanation: "For rational functions, we must exclude values that make the denominator zero."
                    });
                }
                
                if (func.expression.includes('sqrt')) {
                    steps.push({
                        description: "Square Root Restriction",
                        latex: `\\text{Expression under square root must be non-negative}`,
                        explanation: "Real-valued square roots require non-negative arguments."
                    });
                }
            }
        }
        
        return steps;
    }
    
    solveGraphically(input) {
        const func = this.parseFunction(input);
        const steps = [];
        
        if (func) {
            steps.push({
                description: "Graphical Analysis",
                latex: `\\text{Plotting } ${func.latex}`,
                explanation: "We'll analyze the function's graph to understand its properties."
            });
            
            if (func.expression.includes('^2')) {
                steps.push({
                    description: "Quadratic Function Graph",
                    latex: `\\text{Parabolic shape opening ${func.expression.includes('-') ? 'downwards' : 'upwards'}`,
                    explanation: "Quadratic functions produce parabolic graphs."
                });
            }
            else if (func.expression.includes('^3')) {
                steps.push({
                    description: "Cubic Function Graph",
                    latex: `\\text{S-shaped curve with inflection point}`,
                    explanation: "Cubic functions have characteristic S-shaped graphs."
                });
            }
            else if (func.expression.includes('sin') || func.expression.includes('cos')) {
                steps.push({
                    description: "Trigonometric Function Graph",
                    latex: `\\text{Periodic wave with period } 2\\pi`,
                    explanation: "Trigonometric functions produce periodic wave patterns."
                });
            }
            else if (func.expression.includes('exp') || func.expression.includes('e^')) {
                steps.push({
                    description: "Exponential Function Graph",
                    latex: `\\text{Rapid growth or decay curve}`,
                    explanation: "Exponential functions show rapid increase or decrease."
                });
            }
            
            const property = this.detectFunctionProperty(input);
            if (property === 'injective') {
                steps.push({
                    description: "Horizontal Line Test",
                    latex: `\\text{Check if any horizontal line intersects graph more than once}`,
                    explanation: "If no horizontal line intersects more than once, the function is injective."
                });
            }
        }
        
        return steps;
    }
    
    solveWithCalculus(input) {
        const func = this.parseFunction(input);
        const property = this.detectFunctionProperty(input);
        const steps = [];
        
        if (func) {
            if (property === 'derivative') {
                steps.push({
                    description: "Derivative Calculation",
                    latex: `\\frac{d}{d${func.variable}} ${func.latex}`,
                    explanation: "We'll find the rate of change of the function."
                });
                
                if (func.expression.includes('^')) {
                    const power = func.expression.match(/\^(\d+)/)?.[1] || func.expression.match(/\^\(([^)]+)\)/)?.[1];
                    if (power) {
                        steps.push({
                            description: "Power Rule Application",
                            latex: `\\frac{d}{d${func.variable}} ${func.variable}^{${power}} = ${power}${func.variable}^{${power}-1}`,
                            explanation: "Using the power rule for differentiation."
                        });
                    }
                }
                else if (func.expression.includes('sin')) {
                    steps.push({
                        description: "Trigonometric Derivative",
                        latex: `\\frac{d}{d${func.variable}} \\sin(${func.variable}) = \\cos(${func.variable})`,
                        explanation: "Derivative of sine is cosine."
                    });
                }
                else if (func.expression.includes('cos')) {
                    steps.push({
                        description: "Trigonometric Derivative",
                        latex: `\\frac{d}{d${func.variable}} \\cos(${func.variable}) = -\\sin(${func.variable})`,
                        explanation: "Derivative of cosine is negative sine."
                    });
                }
                else if (func.expression.includes('e^')) {
                    steps.push({
                        description: "Exponential Derivative",
                        latex: `\\frac{d}{d${func.variable}} e^{${func.variable}} = e^{${func.variable}}`,
                        explanation: "The exponential function is its own derivative."
                    });
                }
                else if (func.expression.includes('ln')) {
                    steps.push({
                        description: "Logarithmic Derivative",
                        latex: `\\frac{d}{d${func.variable}} \\ln(${func.variable}) = \\frac{1}{${func.variable}}`,
                        explanation: "Derivative of natural logarithm."
                    });
                }
            }
            else if (property === 'integral') {
                steps.push({
                    description: "Integral Calculation",
                    latex: `\\int ${func.latex} \\, d${func.variable}`,
                    explanation: "We'll find the antiderivative of the function."
                });
                
                if (func.expression.includes('^')) {
                    const power = func.expression.match(/\^(\d+)/)?.[1] || func.expression.match(/\^\(([^)]+)\)/)?.[1];
                    if (power) {
                        steps.push({
                            description: "Power Rule for Integration",
                            latex: `\\int ${func.variable}^{${power}} \\, d${func.variable} = \\frac{${func.variable}^{${parseInt(power)+1}}}{${parseInt(power)+1}} + C`,
                            explanation: "Using the reverse power rule for integration."
                        });
                    }
                }
                else if (func.expression.includes('sin')) {
                    steps.push({
                        description: "Trigonometric Integral",
                        latex: `\\int \\sin(${func.variable}) \\, d${func.variable} = -\\cos(${func.variable}) + C`,
                        explanation: "Integral of sine is negative cosine."
                    });
                }
                else if (func.expression.includes('cos')) {
                    steps.push({
                        description: "Trigonometric Integral",
                        latex: `\\int \\cos(${func.variable}) \\, d${func.variable} = \\sin(${func.variable}) + C`,
                        explanation: "Integral of cosine is sine."
                    });
                }
                else if (func.expression.includes('e^')) {
                    steps.push({
                        description: "Exponential Integral",
                        latex: `\\int e^{${func.variable}} \\, d${func.variable} = e^{${func.variable}} + C`,
                        explanation: "The exponential function is its own antiderivative."
                    });
                }
                else if (func.expression.includes('1/')) {
                    steps.push({
                        description: "Logarithmic Integral",
                        latex: `\\int \\frac{1}{${func.variable}} \\, d${func.variable} = \\ln|${func.variable}| + C`,
                        explanation: "Integral of reciprocal function is natural logarithm."
                    });
                }
            }
            else if (property === 'limit') {
                const limitPoint = input.match(/as [a-zA-Z] approaches (\d+|∞)/i)?.[1] || 'a';
                steps.push({
                    description: "Limit Calculation",
                    latex: `\\lim_{${func.variable} \\to ${limitPoint}} ${func.latex}`,
                    explanation: "We'll find the function's behavior as the variable approaches a point."
                });
                
                if (limitPoint === '∞') {
                    steps.push({
                        description: "Limit at Infinity",
                        latex: `\\text{Analyze dominant terms as } ${func.variable} \\text{ grows large}`,
                        explanation: "For polynomial functions, the highest degree term dominates."
                    });
                }
                else {
                    steps.push({
                        description: "Direct Substitution",
                        latex: `\\text{First try substituting } ${func.variable} = ${limitPoint}`,
                        explanation: "If the function is continuous at the point, substitution works."
                    });
                    
                    steps.push({
                        description: "Indeterminate Forms",
                        latex: `\\text{If } \\frac{0}{0} \\text{ or } \\frac{\\infty}{\\infty} \\text{ occurs, apply L'Hôpital's rule}`,
                        explanation: "For indeterminate forms, we may need advanced techniques."
                    });
                }
            }
        }
        
        return steps;
    }
    
    solveNumerically(input) {
        const func = this.parseFunction(input);
        const steps = [];
        
        if (func && /root|zero|solve/i.test(input)) {
            steps.push({
                description: "Finding Roots",
                latex: `\\text{Solve } ${func.latex} = 0`,
                explanation: "We'll find where the function crosses the x-axis."
            });
            
            if (func.expression.includes('^2')) {
                steps.push({
                    description: "Quadratic Formula",
                    latex: `\\text{For } a${func.variable}^2 + b${func.variable} + c = 0, \\text{ solutions are } \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}`,
                    explanation: "Quadratic equations can be solved exactly using the formula."
                });
            }
            else {
                steps.push({
                    description: "Numerical Methods",
                    latex: `\\text{When exact solutions aren't possible, use:}`,
                    explanation: ""
                });
                
                steps.push({
                    description: "Bisection Method",
                    latex: `\\text{Repeatedly bisect interval where sign changes occur}`,
                    explanation: "Guaranteed to converge but may be slow."
                });
                
                steps.push({
                    description: "Newton's Method",
                    latex: `x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}`,
                    explanation: "Faster convergence but requires derivative and good initial guess."
                });
            }
        }
        
        return steps;
    }
    
    solveWithMatrix(input) {
        const steps = [];
        
        if (/linear transformation/i.test(input)) {
            steps.push({
                description: "Matrix Representation",
                latex: `\\text{Find matrix } A \\text{ such that } T(\\vec{x}) = A\\vec{x}`,
                explanation: "Linear transformations can be represented by matrices."
            });
            
            if (/R^2 to R^2/i.test(input)) {
                steps.push({
                    description: "Standard Basis Approach",
                    latex: `A = \\begin{pmatrix} T(\\hat{i}) & T(\\hat{j}) \\end{pmatrix}`,
                    explanation: "The matrix columns are the transformed basis vectors."
                });
            }
            else if (/R^3 to R^2/i.test(input)) {
                steps.push({
                    description: "Standard Basis Approach",
                    latex: `A = \\begin{pmatrix} T(\\hat{i}) & T(\\hat{j}) & T(\\hat{k}) \\end{pmatrix}`,
                    explanation: "The matrix columns are the transformed basis vectors."
                });
            }
        }
        
        return steps;
    }
    
    solveWithComplexAnalysis(input) {
        const func = this.parseFunction(input);
        const steps = [];
        
        if (func && /f\([a-zA-Z]\)/i.test(input) && /[a-zA-Z]\s*∈\s*C/i.test(input)) {
            steps.push({
                description: "Complex Function Analysis",
                latex: `\\text{Analyzing } ${func.latex} \\text{ where } ${func.variable} \\in \\mathbb{C}`,
                explanation: "We'll examine properties of the complex function."
            });
            
            if (/holomorphic|analytic/i.test(input)) {
                steps.push({
                    description: "Cauchy-Riemann Equations",
                    latex: `\\text{Check } \\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y} \\text{ and } \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}`,
                    explanation: "Necessary conditions for complex differentiability."
                });
            }
            
            if (/residue/i.test(input)) {
                steps.push({
                    description: "Residue Theorem",
                    latex: `\\oint_{\\gamma} f(z) dz = 2\\pi i \\sum \\text{Res}(f, a_k)`,
                    explanation: "Relates contour integrals to sums of residues at poles."
                });
            }
        }
        
        return steps;
    }
}

// Enhanced Relation Solver with multiple methods
class RelationSolver extends BaseSolver {
    constructor() {
        super();
        this.solutionStrategies = {
            'Matrix Representation': {
                canApply: input => this.isFiniteRelation(input),
                solve: input => this.solveWithMatrix(input)
            },
            'Graph Theory': {
                canApply: input => this.isGraphableRelation(input),
                solve: input => this.solveWithGraphTheory(input)
            },
            'Logical Analysis': {
                canApply: input => this.isLogicalRelation(input),
                solve: input => this.solveLogically(input)
            },
            'Closure Properties': {
                canApply: input => this.isClosureProblem(input),
                solve: input => this.solveWithClosures(input)
            },
            'Equivalence Classes': {
                canApply: input => this.isEquivalenceRelation(input),
                solve: input => this.solveWithEquivalenceClasses(input)
            },
            'Order Theory': {
                canApply: input => this.isOrderRelation(input),
                solve: input => this.solveWithOrderTheory(input)
            }
        };
    }
    
    validateInput(input) {
        return /relation|reflexive|symmetric|transitive|equivalence|order|R =|∼|partition/i.test(input);
    }
    
    getInvalidInputMessage(input) {
        if (GreetingHandler.isGreeting(input)) {
            return "Hello! For relation problems, provide something like: 'Is R = {(1,1), (2,2)} reflexive?' or 'Find equivalence classes of R'";
        }
        return `"${input}" doesn't appear to be a relation problem. Try: "Is R symmetric?" or "Find the transitive closure of R"`;
    }
    
    // Helper methods
    parseRelation(input) {
        const relationMatch = input.match(/R\s*=\s*\{(.*?)\}/);
        if (!relationMatch) return null;
        
        const pairs = relationMatch[1].split(',').map(pair => {
            const match = pair.match(/\((\d+|[a-zA-Z])\s*,\s*(\d+|[a-zA-Z])\)/);
            return match ? [match[1], match[2]] : null;
        }).filter(pair => pair);
        
        return {
            pairs: pairs,
            elements: [...new Set(pairs.flat())],
            latex: `R = \\{${pairs.map(p => `(${p[0]},${p[1]})`).join(', ')}\\}`
        };
    }
    
    detectRelationProperty(input) {
        if (/reflexive/i.test(input)) return 'reflexive';
        if (/symmetric/i.test(input)) return 'symmetric';
        if (/transitive/i.test(input)) return 'transitive';
        if (/equivalence/i.test(input)) return 'equivalence';
        if (/order|partial order/i.test(input)) return 'order';
        if (/closure/i.test(input)) return 'closure';
        return null;
    }
    
    // Solution methods
    isFiniteRelation(input) {
        return /R\s*=\s*\{.*?\}/.test(input);
    }
    
    isGraphableRelation(input) {
        return /graph|diagram|visualize|draw/i.test(input) || this.isFiniteRelation(input);
    }
    
    isLogicalRelation(input) {
        return /∀|∃|for all|there exists|implies|iff|if and only if/i.test(input);
    }
    
    isClosureProblem(input) {
        return /closure|smallest|containing/i.test(input);
    }
    
    isEquivalenceRelation(input) {
        return /equivalence|partition|class/i.test(input);
    }
    
    isOrderRelation(input) {
        return /order|poset|partial order|total order|chain|antichain/i.test(input);
    }
    
    solveWithMatrix(input) {
        const relation = this.parseRelation(input);
        const property = this.detectRelationProperty(input);
        const steps = [];
        
        if (relation) {
            steps.push({
                description: "Relation Definition",
                latex: relation.latex,
                explanation: "This is the relation we'll analyze."
            });
            
            // Create matrix representation
            const size = relation.elements.length;
            const matrix = Array(size).fill().map(() => Array(size).fill(0));
            const elementToIndex = {};
            relation.elements.forEach((el, i) => elementToIndex[el] = i);
            
            relation.pairs.forEach(([a, b]) => {
                const i = elementToIndex[a];
                const j = elementToIndex[b];
                matrix[i][j] = 1;
            });
            
            const matrixLatex = `\\begin{pmatrix}
                ${matrix.map(row => row.join(' & ')).join(' \\\\ ')}
            \\end{pmatrix}`;
            
            steps.push({
                description: "Matrix Representation",
                latex: matrixLatex,
                explanation: "Rows and columns represent elements, 1 indicates a relation."
            });
            
            if (property === 'reflexive') {
                let isReflexive = true;
                for (let i = 0; i < size; i++) {
                    if (matrix[i][i] !== 1) {
                        isReflexive = false;
                        break;
                    }
                }
                
                steps.push({
                    description: "Reflexive Check",
                    latex: `\\text{Relation is ${isReflexive ? '' : 'not '}reflexive}`,
                    explanation: isReflexive ? 
                        "All diagonal elements are 1 (each element relates to itself)." : 
                        "Not all diagonal elements are 1."
                });
            }
            else if (property === 'symmetric') {
                let isSymmetric = true;
                for (let i = 0; i < size; i++) {
                    for (let j = 0; j < size; j++) {
                        if (matrix[i][j] !== matrix[j][i]) {
                            isSymmetric = false;
                            break;
                        }
                    }
                    if (!isSymmetric) break;
                }
                
                steps.push({
                    description: "Symmetric Check",
                    latex: `\\text{Relation is ${isSymmetric ? '' : 'not '}symmetric}`,
                    explanation: isSymmetric ? 
                        "Matrix is equal to its transpose (if (a,b) ∈ R then (b,a) ∈ R)." : 
                        "Matrix is not equal to its transpose."
                });
            }
            else if (property === 'transitive') {
                // Compute matrix square and check if all 1's in M^2 are in M
                let isTransitive = true;
                const matrixSquared = Array(size).fill().map(() => Array(size).fill(0));
                
                // Compute matrix multiplication
                for (let i = 0; i < size; i++) {
                    for (let j = 0; j < size; j++) {
                        for (let k = 0; k < size; k++) {
                            if (matrix[i][k] && matrix[k][j]) {
                                matrixSquared[i][j] = 1;
                                break;
                            }
                        }
                    }
                }
                
                // Check transitivity
                for (let i = 0; i < size; i++) {
                    for (let j = 0; j < size; j++) {
                        if (matrixSquared[i][j] && !matrix[i][j]) {
                            isTransitive = false;
                            break;
                        }
                    }
                    if (!isTransitive) break;
                }
                
                steps.push({
                    description: "Transitive Check",
                    latex: `\\text{Relation is ${isTransitive ? '' : 'not '}transitive}`,
                    explanation: isTransitive ? 
                        "For all (a,b) and (b,c) in R, (a,c) is also in R." : 
                        "There exists (a,b) and (b,c) in R but (a,c) is not in R."
                });
            }
        }
        
        return steps;
    }
    
    solveWithGraphTheory(input) {
        const relation = this.parseRelation(input);
        const property = this.detectRelationProperty(input);
        const steps = [];
        
        if (relation) {
            steps.push({
                description: "Graph Representation",
                latex: `\\text{Directed graph with vertices } \\{${relation.elements.join(', ')}\\} \\text{ and edges for each pair}`,
                explanation: "Relations can be represented as directed graphs."
            });
            
            if (property === 'reflexive') {
                steps.push({
                    description: "Reflexive Check",
                    latex: `\\text{Check if every vertex has a loop}`,
                    explanation: "Reflexive relations have loops at every vertex."
                });
            }
            else if (property === 'symmetric') {
                steps.push({
                    description: "Symmetric Check",
                    latex: `\\text{Check if every edge has a reverse edge}`,
                    explanation: "Symmetric relations have bidirectional edges."
                });
            }
            else if (property === 'transitive') {
                steps.push({
                    description: "Transitive Check",
                    latex: `\\text{Check if for all paths } a \\to b \\to c, \\text{ there's an edge } a \\to c`,
                    explanation: "Transitivity requires that paths of length 2 imply direct edges."
                });
            }
            else if (property === 'equivalence') {
                steps.push({
                    description: "Equivalence Relation Check",
                    latex: `\\text{Verify reflexive, symmetric, and transitive properties}`,
                    explanation: "Equivalence relations must satisfy all three properties."
                });
            }
        }
        
        return steps;
    }
    
    solveLogically(input) {
        const property = this.detectRelationProperty(input);
        const steps = [];
        
        if (property === 'reflexive') {
            steps.push({
                description: "Reflexive Definition",
                latex: `\\forall a \\in A, (a,a) \\in R`,
                explanation: "Every element is related to itself."
            });
        }
        else if (property === 'symmetric') {
            steps.push({
                description: "Symmetric Definition",
                latex: `\\forall a,b \\in A, (a,b) \\in R \\implies (b,a) \\in R`,
                explanation: "If a is related to b, then b must be related to a."
            });
        }
        else if (property === 'transitive') {
            steps.push({
                description: "Transitive Definition",
                latex: `\\forall a,b,c \\in A, (a,b) \\in R \\land (b,c) \\in R \\implies (a,c) \\in R`,
                explanation: "If a is related to b and b to c, then a must be related to c."
            });
        }
        else if (property === 'equivalence') {
            steps.push({
                description: "Equivalence Relation",
                latex: `\\text{Relation that is reflexive, symmetric, and transitive}`,
                explanation: "Equivalence relations partition the set into equivalence classes."
            });
        }
        else if (property === 'order') {
            steps.push({
                description: "Partial Order",
                latex: `\\text{Relation that is reflexive, antisymmetric, and transitive}`,
                explanation: "Partial orders generalize the ≤ relation on numbers."
            });
        }
        
        return steps;
    }
    
    solveWithClosures(input) {
        const relation = this.parseRelation(input);
        const property = this.detectRelationProperty(input);
        const steps = [];
        
        if (relation && /closure/i.test(input)) {
            steps.push({
                description: "Closure Concept",
                latex: `\\text{Smallest relation containing R that satisfies a given property}`,
                explanation: "We add the minimal number of pairs needed to achieve the property."
            });
            
            if (/reflexive/i.test(input)) {
                const missingPairs = relation.elements.filter(el => 
                    !relation.pairs.some(([a,b]) => a === el && b === el));
                
                if (missingPairs.length > 0) {
                    steps.push({
                        description: "Reflexive Closure",
                        latex: `R \\cup \\{${missingPairs.map(el => `(${el},${el})`).join(', ')}\\}`,
                        explanation: "Added missing pairs (a,a) for reflexivity."
                    });
                }
                else {
                    steps.push({
                        description: "Reflexive Closure",
                        latex: `R \\text{ is already reflexive}`,
                        explanation: "No pairs need to be added."
                    });
                }
            }
            else if (/symmetric/i.test(input)) {
                const missingPairs = relation.pairs
                    .filter(([a,b]) => !relation.pairs.some(([c,d]) => c === b && d === a))
                    .map(([a,b]) => `(${b},${a})`);
                
                if (missingPairs.length > 0) {
                    steps.push({
                        description: "Symmetric Closure",
                        latex: `R \\cup \\{${missingPairs.join(', ')}\\}`,
                        explanation: "Added reverse pairs for symmetry."
                    });
                }
                else {
                    steps.push({
                        description: "Symmetric Closure",
                        latex: `R \\text{ is already symmetric}`,
                        explanation: "No pairs need to be added."
                    });
                }
            }
            else if (/transitive/i.test(input)) {
                steps.push({
                    description: "Transitive Closure",
                    latex: `\\text{Add all pairs (a,c) where (a,b) and (b,c) are in R for some b}`,
                    explanation: "Warshall's algorithm can compute this efficiently."
                });
            }
        }
        
        return steps;
    }
    
    solveWithEquivalenceClasses(input) {
        const relation = this.parseRelation(input);
        const steps = [];
        
        if (relation && this.isEquivalenceRelation(input)) {
            // First verify it's an equivalence relation
            steps.push({
                description: "Check Reflexive",
                latex: `\\text{Verify } \\forall a \\in A, (a,a) \\in R`,
                explanation: "First property of equivalence relations."
            });
            
            steps.push({
                description: "Check Symmetric",
                latex: `\\text{Verify } (a,b) \\in R \\implies (b,a) \\in R`,
                explanation: "Second property of equivalence relations."
            });
            
            steps.push({
                description: "Check Transitive",
                latex: `\\text{Verify } (a,b) \\in R \\land (b,c) \\in R \\implies (a,c) \\in R`,
                explanation: "Third property of equivalence relations."
            });
            
            // Then find equivalence classes (simplified)
            const classes = {};
            relation.elements.forEach(el => {
                const related = relation.pairs
                    .filter(([a,b]) => a === el)
                    .map(([a,b]) => b);
                classes[el] = [...new Set(related)].sort();
            });
            
            const uniqueClasses = Object.values(classes)
                .map(cls => `\\{${cls.join(', ')}\\}`)
                .filter((v, i, a) => a.indexOf(v) === i);
            
            steps.push({
                description: "Equivalence Classes",
                latex: `\\text{Classes: } ${uniqueClasses.join(', ')}`,
                explanation: "Elements in the same class are related to each other."
            });
            
            steps.push({
                description: "Partition",
                latex: `\\text{The equivalence classes partition the set into disjoint subsets}`,
                explanation: "Every element belongs to exactly one equivalence class."
            });
        }
        
        return steps;
    }
    
    solveWithOrderTheory(input) {
        const steps = [];
        
        if (this.isOrderRelation(input)) {
            steps.push({
                description: "Partial Order Properties",
                latex: `\\text{Reflexive, antisymmetric, and transitive}`,
                explanation: "A partial order must satisfy these three properties."
            });
            
            if (/total order/i.test(input)) {
                steps.push({
                    description: "Total Order",
                    latex: `\\text{Additionally, any two elements are comparable}`,
                    explanation: "For any a,b, either a ≤ b or b ≤ a."
                });
            }
            
            if (/hasse/i.test(input)) {
                steps.push({
                    description: "Hasse Diagram",
                    latex: `\\text{Simplified diagram showing covering relations}`,
                    explanation: "Removes reflexive and transitive edges for clarity."
                });
            }
            
            if (/lattice/i.test(input)) {
                steps.push({
                    description: "Lattice Properties",
                    latex: `\\text{Every pair has a least upper bound and greatest lower bound}`,
                    explanation: "Additional structure in some ordered sets."
                });
            }
        }
        
        return steps;
    }
}

// Enhanced Logic Solver with multiple methods
class LogicSolver extends BaseSolver {
    constructor() {
        super();
        this.solutionStrategies = {
            'Truth Table': {
                canApply: input => this.isTruthTableProblem(input),
                solve: input => this.solveWithTruthTable(input)
            },
            'Logical Equivalence': {
                canApply: input => this.isEquivalenceProblem(input),
                solve: input => this.solveWithEquivalences(input)
            },
            'Natural Deduction': {
                canApply: input => this.isProofProblem(input),
                solve: input => this.solveWithNaturalDeduction(input)
            },
            'Resolution Method': {
                canApply: input => this.isClausalForm(input),
                solve: input => this.solveWithResolution(input)
            },
            'Semantic Tableaux': {
                canApply: input => this.isTableauxProblem(input),
                solve: input => this.solveWithTableaux(input)
            },
            'Axiomatic Proof': {
                canApply: input => this.isAxiomaticProblem(input),
                solve: input => this.solveAxiomatically(input)
            }
        };
    }
    
    validateInput(input) {
        return /logic|proposition|tautology|contradiction|∧|∨|¬|→|↔|deduce|infer|proof|valid/i.test(input) ||
               /[A-Za-z]\s*(∧|∨|→|↔)\s*[A-Za-z]/.test(input);
    }
    
    getInvalidInputMessage(input) {
        if (GreetingHandler.isGreeting(input)) {
            return "Hello! For logic problems, provide something like: 'Is (p ∧ q) → p a tautology?' or 'Prove p ∨ ¬p'";
        }
        return `"${input}" doesn't appear to be a logic problem. Try: "Show that p → q ≡ ¬p ∨ q" or "Is (p ∧ q) ∧ ¬p a contradiction?"`;
    }
    
    // Helper methods
    parseProposition(input) {
        // Simple parser for propositional logic
        const cleaned = input
            .replace(/and/gi, '∧')
            .replace(/or/gi, '∨')
            .replace(/not/gi, '¬')
            .replace(/implies/gi, '→')
            .replace(/iff/gi, '↔');
        
        return {
            text: cleaned,
            latex: cleaned
                .replace(/∧/g, '\\land')
                .replace(/∨/g, '\\lor')
                .replace(/¬/g, '\\neg')
                .replace(/→/g, '\\rightarrow')
                .replace(/↔/g, '\\leftrightarrow')
        };
    }
    
    detectProblemType(input) {
        if (/tautology/i.test(input)) return 'tautology';
        if (/contradiction/i.test(input)) return 'contradiction';
        if (/equivalence|≡/i.test(input)) return 'equivalence';
        if (/prove|deduce|infer/i.test(input)) return 'proof';
        return null;
    }
    
    // Solution methods
    isTruthTableProblem(input) {
        return /truth table|tautology|contradiction|all cases/i.test(input) || 
               (this.parseProposition(input).text.split(/[∧∨¬→↔]/).length <= 3);
    }
    
    isEquivalenceProblem(input) {
        return /equivalence|≡|same truth table|equal/i.test(input);
    }
    
    isProofProblem(input) {
        return /prove|deduce|infer|show|therefore/i.test(input);
    }
    
    isClausalForm(input) {
        return /clause|conjunctive normal form|CNF|resolution/i.test(input);
    }
    
    isTableauxProblem(input) {
        return /tableau|tree method/i.test(input);
    }
    
    isAxiomaticProblem(input) {
        return /axiom|hilbert/i.test(input);
    }
    
    solveWithTruthTable(input) {
        const prop = this.parseProposition(input);
        const problemType = this.detectProblemType(input);
        const steps = [];
        
        steps.push({
            description: "Proposition Analysis",
            latex: prop.latex,
            explanation: "We'll analyze this logical expression."
        });
        
        if (problemType === 'tautology') {
            steps.push({
                description: "Tautology Check",
                latex: `\\text{Check if the expression is always true in all cases}`,
                explanation: "A tautology is true for all possible truth assignments."
            });
        }
        else if (problemType === 'contradiction') {
            steps.push({
                description: "Contradiction Check",
                latex: `\\text{Check if the expression is always false in all cases}`,
                explanation: "A contradiction is false for all possible truth assignments."
            });
        }
        
        // For simple expressions, show truth table structure
        const vars = [...new Set(prop.text.match(/[A-Za-z]/g))];
        if (vars && vars.length <= 3) {
            steps.push({
                description: "Truth Table Structure",
                latex: `\\begin{array}{${'c'.repeat(vars.length)}|c}
                    ${vars.join(' & ')} & ${prop.latex} \\\\
                    \\hline
                    \\text{All combinations} & \\text{Result}
                \\end{array}`,
                explanation: "We'll examine all possible truth assignments."
            });
            
            if (problemType === 'tautology') {
                steps.push({
                    description: "Tautology Verification",
                    latex: `\\text{Check that the result column is all 1's (true)}`,
                    explanation: "For a tautology, every row must evaluate to true."
                });
            }
            else if (problemType === 'contradiction') {
                steps.push({
                    description: "Contradiction Verification",
                    latex: `\\text{Check that the result column is all 0's (false)}`,
                    explanation: "For a contradiction, every row must evaluate to false."
                });
            }
        }
        
        return steps;
    }
    
    solveWithEquivalences(input) {
        const prop = this.parseProposition(input);
        const steps = [];
        
        steps.push({
            description: "Logical Equivalence Approach",
            latex: `\\text{Show } ${prop.latex} \\text{ is equivalent to another expression}`,
            explanation: "We'll use known logical equivalences to transform the expression."
        });
        
        if (prop.text.includes('→')) {
            steps.push({
                description: "Implication Equivalence",
                latex: `p \\rightarrow q \\equiv \\neg p \\lor q`,
                explanation: "First equivalence for implication elimination."
            });
        }
        
        if (prop.text.includes('¬(p ∧ q)')) {
            steps.push({
                description: "De Morgan's Law",
                latex: `\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q`,
                explanation: "Applying De Morgan's law to distribute negation."
            });
        }
        else if (prop.text.includes('¬(p ∨ q)')) {
            steps.push({
                description: "De Morgan's Law",
                latex: `\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q`,
                explanation: "Applying De Morgan's law to distribute negation."
            });
        }
        
        if (prop.text.includes('↔')) {
            steps.push({
                description: "Biconditional Equivalence",
                latex: `p \\leftrightarrow q \\equiv (p \\rightarrow q) \\land (q \\rightarrow p)`,
                explanation: "Biconditional can be expressed as two implications."
            });
        }
        
        return steps;
    }
    
    solveWithNaturalDeduction(input) {
        const prop = this.parseProposition(input);
        const steps = [];
        
        steps.push({
            description: "Natural Deduction Proof",
            latex: `\\text{Prove } ${prop.latex}`,
            explanation: "We'll construct a proof using introduction and elimination rules."
        });
        
        if (prop.text.includes('∧')) {
            steps.push({
                description: "Conjunction Introduction (∧I)",
                latex: `\\frac{p \\quad q}{p \\land q}`,
                explanation: "If you have both p and q, you can derive p ∧ q."
            });
            
            steps.push({
                description: "Conjunction Elimination (∧E)",
                latex: `\\frac{p \\land q}{p} \\quad \\frac{p \\land q}{q}`,
                explanation: "From p ∧ q, you can derive either p or q."
            });
        }
        
        if (prop.text.includes('∨')) {
            steps.push({
                description: "Disjunction Introduction (∨I)",
                latex: `\\frac{p}{p \\lor q} \\quad \\frac{q}{p \\lor q}`,
                explanation: "From either p or q, you can derive p ∨ q."
            });
            
            steps.push({
                description: "Disjunction Elimination (∨E)",
                latex: `\\frac{p \\lor q \\quad p \\vdash r \\quad q \\vdash r}{r}`,
                explanation: "To use p ∨ q, assume p and derive conclusion, then assume q and derive same conclusion."
            });
        }
        
        if (prop.text.includes('→')) {
            steps.push({
                description: "Implication Introduction (→I)",
                latex: `\\frac{p \\vdash q}{p \\rightarrow q}`,
                explanation: "Assume antecedent, derive consequent, then discharge assumption."
            });
            
            steps.push({
                description: "Implication Elimination (→E)",
                latex: `\\frac{p \\rightarrow q \\quad p}{q}`,
                explanation: "From p → q and p, you can derive q (modus ponens)."
            });
        }
        
        if (prop.text.includes('¬')) {
            steps.push({
                description: "Negation Introduction (¬I)",
                latex: `\\frac{p \\vdash \\bot}{\\neg p}`,
                explanation: "If assuming p leads to contradiction, derive ¬p."
            });
            
            steps.push({
                description: "Negation Elimination (¬E)",
                latex: `\\frac{p \\quad \\neg p}{\\bot}`,
                explanation: "From p and ¬p, derive contradiction."
            });
        }
        
        return steps;
    }
    
    solveWithResolution(input) {
        const prop = this.parseProposition(input);
        const steps = [];
        
        steps.push({
            description: "Resolution Method",
            latex: `\\text{Convert to CNF and apply resolution steps}`,
            explanation: "We'll use this refutation-complete method for logical reasoning."
        });
        
        steps.push({
            description: "Conversion to Conjunctive Normal Form (CNF)",
            latex: `\\text{Eliminate implications and move negations inward}`,
            explanation: "First step is to transform the formula into a conjunction of disjunctions."
        });
        
        if (prop.text.includes('→')) {
            steps.push({
                description: "Eliminate Implication",
                latex: `p \\rightarrow q \\equiv \\neg p \\lor q`,
                explanation: "Remove implications using this equivalence."
            });
        }
        
        steps.push({
            description: "Apply De Morgan's Laws if needed",
            latex: `\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q \\quad \\neg(p \\lor q) \\equiv \\neg p \\land \\neg q`,
            explanation: "Distribute negations inward when necessary."
        });
        
        steps.push({
            description: "Resolution Rule",
            latex: `\\frac{p \\lor q, \\quad \\neg p \\lor r}{q \\lor r}`,
            explanation: "The resolution rule combines two clauses containing complementary literals."
        });
        
        return steps;
    }
    
    solveWithTableaux(input) {
        const prop = this.parseProposition(input);
        const steps = [];
        
        steps.push({
            description: "Semantic Tableaux Method",
            latex: `\\text{Tree-based decomposition to check satisfiability}`,
            explanation: "We'll systematically explore all possible interpretations."
        });
        
        steps.push({
            description: "Tableau Expansion Rules",
            latex: `\\begin{aligned}
                &\\alpha \\text{-rules (conjunctions)} \\\\
                &\\beta \\text{-rules (disjunctions)}
            \\end{aligned}`,
            explanation: "Different rules apply depending on the main connective."
        });
        
        if (prop.text.includes('∧')) {
            steps.push({
                description: "α-Rule for Conjunction",
                latex: `\\frac{p \\land q}{p \\\\ q}`,
                explanation: "Break conjunction into its components."
            });
        }
        
        if (prop.text.includes('∨')) {
            steps.push({
                description: "β-Rule for Disjunction",
                latex: `\\frac{p \\lor q}{p | q}`,
                explanation: "Split into two branches for disjunction."
            });
        }
        
        if (prop.text.includes('¬')) {
            steps.push({
                description: "Negation Rules",
                latex: `\\frac{\\neg \\neg p}{p} \\quad \\frac{\\neg(p \\land q)}{\\neg p | \\neg q} \\quad \\frac{\\neg(p \\lor q)}{\\neg p \\\\ \\neg q}`,
                explanation: "Different rules for negated formulas."
            });
        }
        
        return steps;
    }
    
    solveAxiomatically(input) {
        const prop = this.parseProposition(input);
        const steps = [];
        
        steps.push({
            description: "Axiomatic Proof",
            latex: `\\text{Start with axioms and apply modus ponens}`,
            explanation: "Hilbert-style proof using logical axioms."
        });
        
        steps.push({
            description: "Sample Axioms",
            latex: `\\begin{aligned}
                &1. \\phi \\to (\\psi \\to \\phi) \\\\
                &2. (\\phi \\to (\\psi \\to \\chi)) \\to ((\\phi \\to \\psi) \\to (\\phi \\to \\chi)) \\\\
                &3. (\\neg \\psi \\to \\neg \\phi) \\to (\\phi \\to \\psi)
            \\end{aligned}`,
            explanation: "Common axiom schemas for propositional logic."
        });
        
        steps.push({
            description: "Modus Ponens",
            latex: `\\frac{\\phi \\to \\psi \\quad \\phi}{\\psi}`,
            explanation: "Main rule of inference in axiomatic systems."
        });
        
        return steps;
    }
}

// Main Application Class with enhanced features
class MathSolverApp {
    constructor() {
        this.chatHistory = document.getElementById('chat-history');
        this.userInput = document.getElementById('user-input');
        this.sendButton = document.getElementById('send-button');
        this.solverType = document.getElementById('solver-type');
        this.imageUpload = document.getElementById('image-upload');
        this.downloadPdfButton = document.getElementById('download-pdf');
        
        this.solvers = {
            sets: new SetSolver(),
            induction: new InductionSolver(),
            functions: new FunctionSolver(),
            relations: new RelationSolver(),
            logic: new LogicSolver()
        };
        
        this.conversationHistory = [];
        this.currentSolverType = '';
        
        this.initEventListeners();
        this.addWelcomeMessage();
    }
    
    initEventListeners() {
        this.sendButton.addEventListener('click', () => this.handleSendMessage());
        
        this.userInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleSendMessage();
            }
        });
        
        this.imageUpload.addEventListener('change', (e) => this.handleImageUpload(e));
        
        this.solverType.addEventListener('change', () => {
            this.currentSolverType = this.solverType.value;
            const solverName = this.solverType.options[this.solverType.selectedIndex].text;
            this.addMessageToChat('bot', `Solver changed to: ${solverName}`);
            this.showExampleCards();
        });
        
        this.downloadPdfButton.addEventListener('click', () => this.generatePDF());
        
        // Event delegation for action buttons
        this.chatHistory.addEventListener('click', (e) => {
            if (e.target.closest('.copy-button')) {
                this.copySolution(e.target.closest('.message'));
            }
            else if (e.target.closest('.read-button')) {
                this.readSolution(e.target.closest('.message'));
            }
            else if (e.target.closest('.edit-button')) {
                this.editSolution(e.target.closest('.message'));
            }
            else if (e.target.closest('.use-example')) {
                this.useExample(e.target.closest('.example-card'));
            }
        });
    }
    
    addWelcomeMessage() {
        setTimeout(() => {
            this.addMessageToChat('bot', GreetingHandler.getRandomGreeting());
            this.showExampleCards();
        }, 500);
    }
    
    showExampleCards() {
        if (this.currentSolverType) {
            const examples = GreetingHandler.getExampleCards(this.currentSolverType);
            if (examples) {
                this.addMessageToChat('bot', examples);
            }
        }
    }
    
    useExample(card) {
        const exampleText = card.querySelector('p').textContent;
        this.userInput.value = exampleText;
        this.userInput.focus();
    }
    
    async handleSendMessage() {
        const message = this.userInput.value.trim();
        if (!message) return;
        
        this.addMessageToChat('user', message);
        this.userInput.value = '';
        
        const loadingMessageId = this.addLoadingIndicator();
        
        try {
            const response = await this.processMessage(message);
            this.addMessageToChat('bot', response);
        } catch (error) {
            console.error('Error:', error);
            this.addMessageToChat('bot', "I encountered an error processing your request. Please try again.");
        } finally {
            this.removeLoadingIndicator(loadingMessageId);
        }
    }
    
    async processMessage(message) {
        if (GreetingHandler.isGreeting(message)) {
            return GreetingHandler.getRandomGreeting();
        }
        
        if (message.toLowerCase() === 'clear') {
            this.chatHistory.innerHTML = '';
            this.conversationHistory = [];
            this.addWelcomeMessage();
            return "Chat history cleared.";
        }
        
        const solverType = this.solverType.value;
        if (!solverType) {
            return this.guessSolverType(message);
        }
        
        const solver = this.solvers[solverType];
        if (!solver.validateInput(message)) {
            return solver.getInvalidInputMessage(message);
        }
        
        const solution = await solver.solve(message);
        this.conversationHistory.push({
            timestamp: new Date().toISOString(),
            input: message,
            solver: solverType,
            solution: solution
        });
        
        return solution;
    }
    
    guessSolverType(message) {
        const lowerMsg = message.toLowerCase();
        
        if (/set|union|intersect|∪|∩|element|member/i.test(lowerMsg)) {
            return "Your question seems related to sets. Please select 'Sets' from the dropdown.";
        }
        
        if (/induction|prove|base case|inductive|∀n|P\([a-zA-Z]\)/i.test(lowerMsg)) {
            return "This appears to be an induction problem. Please select 'Induction' from the dropdown.";
        }
        
        if (/function|f\([a-zA-Z]\)|domain|range|injective|bijective|surjective|inverse/i.test(lowerMsg)) {
            return "Your question seems about functions. Please select 'Functions' from the dropdown.";
        }
        
        if (/relation|reflexive|symmetric|transitive|equivalence|order|R =|∼/i.test(lowerMsg)) {
            return "This looks like a relations problem. Please select 'Relations' from the dropdown.";
        }
        
        if (/logic|truth table|tautology|contradiction|∧|∨|¬|→|↔|proposition/i.test(lowerMsg)) {
            return "Your question seems related to logic. Please select 'Logic' from the dropdown.";
        }
        
        return "Please select a solver type from the dropdown menu to proceed.";
    }
    
    async handleImageUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const loadingMessageId = this.addLoadingIndicator();
        
        try {
            // Show image preview
            const reader = new FileReader();
            reader.onload = (e) => {
                this.addMessageToChat('user', `<img src="${e.target.result}" class="image-preview" alt="Uploaded problem">`);
            };
            reader.readAsDataURL(file);
            
            // Extract text from image
            const extractedText = await OCRProcessor.extractTextFromImage(file);
            
            // Auto-detect and solve if possible
            const solverType = this.detectSolverFromText(extractedText);
            if (solverType) {
                this.solverType.value = solverType;
                this.currentSolverType = solverType;
                this.addMessageToChat('bot', `Detected ${solverType} problem from image. Processing...`);
                const response = await this.processMessage(extractedText);
                this.addMessageToChat('bot', response);
            } else {
                this.userInput.value = extractedText;
                this.addMessageToChat('bot', `I extracted this text from your image: "${extractedText}". Please select a solver and click send.`);
            }
        } catch (error) {
            console.error('Image processing error:', error);
            this.addMessageToChat('bot', "Could not process the image. Please try again or describe your problem.");
        } finally {
            this.removeLoadingIndicator(loadingMessageId);
            event.target.value = '';
        }
    }
    
    detectSolverFromText(text) {
        if (/set|union|intersect|∪|∩|element|member/i.test(text)) return 'sets';
        if (/induction|prove|base case|inductive|∀n|P\([a-zA-Z]\)/i.test(text)) return 'induction';
        if (/function|f\([a-zA-Z]\)|domain|range|injective|bijective|surjective|inverse/i.test(text)) return 'functions';
        if (/relation|reflexive|symmetric|transitive|equivalence|order|R =|∼/i.test(text)) return 'relations';
        if (/logic|truth table|tautology|contradiction|∧|∨|¬|→|↔|proposition/i.test(text)) return 'logic';
        return null;
    }
    
    addMessageToChat(role, content) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${role}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = LatexRenderer.render(content);
        
        messageDiv.appendChild(contentDiv);
        this.chatHistory.appendChild(messageDiv);
        this.chatHistory.scrollTop = this.chatHistory.scrollHeight;
        
        if (window.MathJax) {
            window.MathJax.typesetPromise([messageDiv]);
        }
    }
    
    addLoadingIndicator() {
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'message bot-message';
        loadingDiv.id = 'loading-message-' + Date.now();
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = 'Thinking... <span class="loading-dots"></span>';
        
        loadingDiv.appendChild(contentDiv);
        this.chatHistory.appendChild(loadingDiv);
        this.chatHistory.scrollTop = this.chatHistory.scrollHeight;
        
        return loadingDiv.id;
    }
    
    removeLoadingIndicator(id) {
        const loadingElement = document.getElementById(id);
        if (loadingElement) {
            loadingElement.remove();
        }
    }
    
    copySolution(messageElement) {
        const content = messageElement.querySelector('.message-content');
        const range = document.createRange();
        range.selectNode(content);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        
        try {
            document.execCommand('copy');
            const originalText = messageElement.querySelector('.copy-button').innerHTML;
            messageElement.querySelector('.copy-button').innerHTML = 'Copied!';
            
            setTimeout(() => {
                messageElement.querySelector('.copy-button').innerHTML = originalText;
            }, 2000);
        } catch (err) {
            console.error('Failed to copy: ', err);
        }
        
        window.getSelection().removeAllRanges();
    }
    
    readSolution(messageElement) {
        const content = messageElement.querySelector('.message-content');
        const text = content.textContent || content.innerText;
        
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.9;
            speechSynthesis.speak(utterance);
            
            const originalText = messageElement.querySelector('.read-button').innerHTML;
            messageElement.querySelector('.read-button').innerHTML = 'Reading...';
            
            utterance.onend = () => {
                messageElement.querySelector('.read-button').innerHTML = originalText;
            };
        } else {
            alert("Text-to-speech is not supported in your browser.");
        }
    }
    
    editSolution(messageElement) {
        const content = messageElement.querySelector('.message-content');
        const currentText = content.textContent || content.innerText;
        
        const textarea = document.createElement('textarea');
        textarea.className = 'edit-textarea';
        textarea.value = currentText;
        
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'edit-buttons';
        
        const saveButton = document.createElement('button');
        saveButton.textContent = 'Save';
        saveButton.className = 'btn btn-primary';
        saveButton.addEventListener('click', () => {
            content.innerHTML = LatexRenderer.render(textarea.value);
            if (window.MathJax) {
                window.MathJax.typesetPromise([content]);
            }
            textarea.replaceWith(content);
            buttonContainer.remove();
        });
        
        const cancelButton = document.createElement('button');
        cancelButton.textContent = 'Cancel';
        cancelButton.className = 'btn';
        cancelButton.addEventListener('click', () => {
            textarea.replaceWith(content);
            buttonContainer.remove();
        });
        
        buttonContainer.appendChild(saveButton);
        buttonContainer.appendChild(cancelButton);
        
        content.replaceWith(textarea);
        messageElement.appendChild(buttonContainer);
        textarea.focus();
    }
    
    async generatePDF() {
        if (this.conversationHistory.length === 0) {
            this.addMessageToChat('bot', "No conversation to download.");
            return;
        }
        
        const loadingMessageId = this.addLoadingIndicator();
        
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            // Add title
            doc.setFontSize(20);
            doc.setTextColor(40);
            doc.text('Math Solver Conversation', 105, 20, { align: 'center' });
            
            // Add subtitle
            doc.setFontSize(12);
            doc.setTextColor(100);
            doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 30, { align: 'center' });
            
            // Add content
            let yPosition = 50;
            doc.setFontSize(12);
            doc.setTextColor(0);
            
            this.conversationHistory.forEach((entry, index) => {
                // User message
                doc.setFont('helvetica', 'bold');
                doc.text(`User (${new Date(entry.timestamp).toLocaleTimeString()}):`, 20, yPosition);
                doc.setFont('helvetica', 'normal');
                
                const userLines = doc.splitTextToSize(LatexRenderer.renderForPdf(entry.input), 170);
                doc.text(userLines, 20, yPosition + 7);
                yPosition += 7 + (userLines.length * 7);
                
                // Solver info
                doc.setFont('helvetica', 'italic');
                doc.text(`Solved using ${entry.solver} solver:`, 20, yPosition);
                yPosition += 7;
                
                // Bot response
                doc.setFont('helvetica', 'normal');
                const botLines = doc.splitTextToSize(LatexRenderer.renderForPdf(entry.solution), 170);
                doc.text(botLines, 20, yPosition + 7);
                yPosition += 7 + (botLines.length * 7) + 10;
                
                // Add new page if needed
                if (yPosition > 250 && index < this.conversationHistory.length - 1) {
                    doc.addPage();
                    yPosition = 20;
                }
            });
            
            // Save the PDF
            doc.save(`math-solver-conversation-${new Date().toISOString().slice(0, 10)}.pdf`);
            
        } catch (error) {
            console.error('PDF generation error:', error);
            this.addMessageToChat('bot', "Failed to generate PDF. Please try again.");
        } finally {
            this.removeLoadingIndicator(loadingMessageId);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (!window.jspdf) {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
        script.onload = () => new MathSolverApp();
        document.head.appendChild(script);
    } else {
        new MathSolverApp();
    }
});