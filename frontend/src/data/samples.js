// Ready-made snippets for the workspace, lab and performance pages.

export const SAMPLES = [
  {
    id: 'py-hello',
    title: 'Hello from Python',
    language: 'python',
    code: "print('Hello PolyglotMesh')\n",
  },
  {
    id: 'py-pricing',
    title: 'Dynamic pricing',
    language: 'python',
    code: `# Demand-based pricing rule
def price(base, demand, stock):
    multiplier = 1.0
    if demand > 80:
        multiplier += 0.15
    elif demand < 30:
        multiplier -= 0.10
    if stock < 10:
        multiplier += 0.05
    return round(base * multiplier, 2)

for demand, stock in [(90, 5), (50, 40), (20, 100)]:
    print(f"demand={demand} stock={stock} -> {price(499, demand, stock)}")
`,
  },
  {
    id: 'py-infinite',
    title: 'Infinite loop (sandbox demo)',
    language: 'python',
    code: `# The sandbox stops this after the timeout.
while True:
    pass
`,
  },
  {
    id: 'py-file',
    title: 'Read a file (sandbox demo)',
    language: 'python',
    code: `# File access is not allowed inside the sandbox.
print(open('/etc/passwd').read())
`,
  },
  {
    id: 'js-hello',
    title: 'Hello from JavaScript',
    language: 'javascript',
    code: "console.log('Hello PolyglotMesh');\n",
  },
  {
    id: 'js-validate',
    title: 'Validate order input',
    language: 'javascript',
    code: `// Custom validation rule written in JavaScript
function validate(order) {
  const errors = [];
  if (!order.email || !/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(order.email)) errors.push('email is invalid');
  if (!Number.isInteger(order.quantity) || order.quantity < 1) errors.push('quantity must be 1 or more');
  return errors;
}

console.log(JSON.stringify(validate({ email: 'asha@example.com', quantity: 2 })));
console.log(JSON.stringify(validate({ email: 'nope', quantity: 0 })));
`,
  },
  {
    id: 'js-infinite',
    title: 'Infinite loop (sandbox demo)',
    language: 'javascript',
    code: `// The sandbox stops this after the timeout.
while (true) {}
`,
  },
  {
    id: 'js-require',
    title: 'Use require (sandbox demo)',
    language: 'javascript',
    code: `// Node-style modules are not available in the sandbox.
const fs = require('fs');
console.log(fs.readdirSync('/'));
`,
  },
  {
    id: 'java-sketch',
    title: 'Java sketch (highlight only)',
    language: 'java',
    code: `// Java tabs have syntax highlighting only.
// Java runs in the Spring Boot backend; Python and JavaScript run through GraalVM.
public class PricingService {
    public double finalPrice(double base, int quantity) {
        double discount = quantity >= 10 ? 0.10 : 0.0;
        return Math.round(base * quantity * (1 - discount) * 100.0) / 100.0;
    }
}
`,
  },
];

export const STARTER_SAMPLE_IDS = ['py-pricing', 'js-validate'];

export function sampleById(id) {
  return SAMPLES.find((s) => s.id === id);
}

export function samplesFor(language) {
  return SAMPLES.filter((s) => s.language === language);
}

// Code used by the HashMap interop demo (the Java side passes a HashMap called "data").
export const INTEROP_CODE = {
  python: `base = data["basePrice"]
qty = data["quantity"]
discount = 0.1 if qty >= 10 else 0.0
data["discount"] = discount
data["total"] = round(base * qty * (1 - discount), 2)
print("Python updated the Java HashMap in place")
`,
  javascript: `const base = data.basePrice;
const qty = data.quantity;
const discount = qty >= 10 ? 0.1 : 0;
data.discount = discount;
data.total = Math.round(base * qty * (1 - discount) * 100) / 100;
console.log("JavaScript updated the Java HashMap in place");
`,
};

export const INTEROP_DATA = {
  basePrice: 499.0,
  quantity: 12,
  currency: 'INR',
};
