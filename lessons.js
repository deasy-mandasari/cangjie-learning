const CHAPTERS=[
 {
  "name": "Fundamental",
  "sub": "Learn the language and its foundations",
  "level": "Beginner",
  "color": "#197b81",
  "icon": "01",
  "project": "Electricity Billing System"
 },
 {
  "name": "Control Flow",
  "sub": "Decisions, input and repetition",
  "level": "Beginner",
  "color": "#197b81",
  "icon": "02",
  "project": "ATM & grading system"
 },
 {
  "name": "Functions",
  "sub": "Modular code, functions and recursion",
  "level": "Intermediate",
  "color": "#5269d1",
  "icon": "03",
  "project": "Electrical engineering calculator"
 },
 {
  "name": "Data Structures",
  "sub": "Arrays, collections, stacks and queues",
  "level": "Intermediate",
  "color": "#5269d1",
  "icon": "04",
  "project": "Sensor data analyzer"
 },
 {
  "name": "Enum & Option",
  "sub": "Type safety and pattern matching",
  "level": "Intermediate",
  "color": "#5269d1",
  "icon": "05",
  "project": "Order status tracker"
 },
 {
  "name": "Object-Oriented Programming",
  "sub": "Classes, structs, interfaces and inheritance",
  "level": "Advanced",
  "color": "#9161b0",
  "icon": "06",
  "project": "Smart home management"
 },
 {
  "name": "Advanced Cangjie",
  "sub": "Generics, functional programming, I/O, concurrency",
  "level": "Advanced",
  "color": "#9161b0",
  "icon": "07",
  "project": "Log file processing"
 },
 {
  "name": "Competition Algorithms",
  "sub": "Problem solving and regional competition strategy",
  "level": "Competition",
  "color": "#c27a21",
  "icon": "08",
  "project": "Regional programming challenge"
 }
];
const LESSONS=[
 {
  "id": "1.1",
  "c": 1,
  "n": 1,
  "t": "Your first program & toolchain",
  "g": "Explain the compiler, then write and run a first program.",
  "terms": [
   [
    "Source code",
    "Instructions written by a human in a .cj file."
   ],
   [
    "Compiler",
    "A tool that checks and translates source code before execution."
   ],
   [
    "Entry point",
    "The starting point of program execution."
   ],
   [
    "Syntax",
    "The rules for writing valid code."
   ],
   [
    "Output",
    "The result produced by a program."
   ],
   [
    "SDK",
    "Software development kit: compiler, tools, and libraries."
   ]
  ],
  "analogy": "Source code is like a recipe. The compiler checks and translates the recipe; running the program is like following it.",
  "theory": [
   "Cangjie files use the .cj extension. Save the code as hello.cj. With the SDK installed, check cjc -v, compile with cjc hello.cj -o hello, then run the executable (./hello on Linux). cjpm manages projects and dependencies.",
   "main() is the entry point. Braces group instructions, which execute in order. print writes without adding a newline; println adds a newline. Text literals use quotation marks. println(\"\") prints an empty string and a newline; print(\"\") does not move to a new line.",
   "Comments // or /* ... */ are ignored. Escape sequence \\n is a newline; \\t is a tab. A compilation error stops compilation, while a logic error may run but produce a wrong answer."
  ],
  "code": "main() {\n    // First program\n    print(\"Hello \")\n    println(\"Cangjie\")\n    println(\"Ready to learn!\")\n}",
  "out": "Hello Cangjie\nReady to learn!",
  "steps": [
   "main() marks the entry point.",
   "print writes Hello and a space without a newline.",
   "println completes the first line with Cangjie and adds a newline.",
   "The last println writes the second line."
  ],
  "trap": "Do not paste cjc commands inside main(); enter them in the terminal. Comments do not print anything.",
  "qs": [
   {
    "question": "What does a compiler do?",
    "correct": "Checks and translates code",
    "options": [
     "Calculates quiz scores",
     "Checks and translates code",
     "Stores user names"
    ],
    "why": "The compiler processes source code before execution."
   },
   {
    "question": "What does print(\"A\") followed by println(\"B\") display?",
    "correct": "AB on one line",
    "options": [
     "AB on one line",
     "A and B on separate lines",
     "B only"
    ],
    "why": "print does not add a newline."
   }
  ],
  "task": "Write a three-line profile: name, study program, and learning objective.",
  "hint": "Use main() and three println calls.",
  "expected": "Name: Student\nProgram: Electrical Engineering\nGoal: Master Cangjie",
  "ref": "basic_programming_concepts/program_structure.html"
 },
 {
  "id": "1.2",
  "c": 1,
  "n": 2,
  "t": "Variables, let & var",
  "g": "Declare values and choose the right mutability.",
  "terms": [
   [
    "Identifier",
    "A name that identifies a program entity."
   ],
   [
    "Binding",
    "An association between a name and a value."
   ],
   [
    "Initialization",
    "Assigning the initial value."
   ],
   [
    "Reassignment",
    "Assigning a new value to an existing binding."
   ],
   [
    "Mutable",
    "Able to be reassigned."
   ],
   [
    "Immutable binding",
    "A binding that cannot be reassigned after initialization."
   ],
   [
    "Scope",
    "The region where a name is valid."
   ]
  ],
  "analogy": "Think of a labeled box. let fixes the binding to its initial value; var allows the value to be replaced.",
  "theory": [
   "Use let by default. Choose var if the same binding will receive another value, including +=, -= and ++. A computed result assigned only once still uses let.",
   "Identifiers may contain digits in the middle or end, but cannot start with a digit or contain spaces. value, Value, and VALUE are different. Do not redeclare a name in the same scope.",
   "For objects, let does not necessarily freeze their contents. The variable's type remains fixed even when var is used."
  ],
  "code": "main() {\n    let name = \"Laptop\"\n    var stock = 50\n    let sold = 12\n    stock -= sold\n    println(name)\n    println(stock)\n}",
  "out": "Laptop\n38",
  "steps": [
   "name and sold are assigned once, so use let.",
   "stock uses var because it will change.",
   "stock -= sold reads 50 and stores 50 - 12.",
   "println(stock) displays the value, not the literal word stock."
  ],
  "trap": "println(\"stock\") prints the word stock. let x = 5 followed by x = 8 is invalid. Use named values instead of unnecessary hardcoding.",
  "qs": [
   {
    "question": "Which declaration is best for a balance that will be reduced?",
    "correct": "var",
    "options": [
     "var",
     "let",
     "String"
    ],
    "why": "The balance must receive a new value."
   },
   {
    "question": "let quantity = 5; let total = quantity * 3. Must total use var?",
    "correct": "No, let is sufficient",
    "options": [
     "Yes, because it is computed",
     "Yes, because it is an integer",
     "No, let is sufficient"
    ],
    "why": "A single assignment is not reassignment."
   }
  ],
  "task": "Simulate sensor inventory: 120 in stock, 18 sold, 7 added. Print final stock.",
  "hint": "Use one var, two let bindings, -= and +=.",
  "expected": "109",
  "ref": "basic_programming_concepts/program_structure.html"
 },
 {
  "id": "1.3",
  "c": 1,
  "n": 3,
  "t": "Data types & representation",
  "g": "Choose integers, floats, Bool, String, Rune and Unit.",
  "terms": [
   [
    "Integer",
    "A whole number."
   ],
   [
    "Float",
    "A representation of fractional values with limited precision."
   ],
   [
    "Bit",
    "A binary digit, 0 or 1."
   ],
   [
    "Byte",
    "Eight bits."
   ],
   [
    "Signed",
    "A numeric type that supports negative and nonnegative values."
   ],
   [
    "Unsigned",
    "A numeric type that supports nonnegative values."
   ],
   [
    "Unicode",
    "A standard for character identities."
   ],
   [
    "Rune",
    "One Unicode scalar value."
   ],
   [
    "Unit",
    "A type with the single value ()."
   ]
  ],
  "analogy": "Different containers suit different things. Use an integer for quantity, Float for voltage, String for a name, Bool for a status.",
  "theory": [
   "A signed n-bit integer ranges from −2^(n−1) to 2^(n−1)−1; unsigned from 0 to 2^n−1. Int8 is −128..127; UInt8 is 0..255. Int16, Int32, Int64 and their unsigned equivalents follow the same rule. Int64 is the default for an unconstrained integer literal.",
   "Float16/32/64 differ in precision. Float64 is convenient but not an exact decimal representation. Bool has only true and false. String stores text; Rune denotes a Unicode scalar such as r'A'. ASCII's 128 codes are included in Unicode (U+0000–U+007F); UTF-8 encodes these in one byte. Unit has one value (), not zero, false, or an empty string.",
   "Overflow means a result exceeds a type's range. Integer division truncates toward zero: 7 / 2 is 3. Int64 is useful for large integers, but not for fractions, Boolean states or text."
  ],
  "code": "main() {\n    let name: String = \"Nia\"\n    let age: Int64 = 19\n    let gpa: Float64 = 3.75\n    let passed: Bool = true\n    let grade: Rune = r'A'\n    println(name)\n    println(age)\n    println(gpa)\n    println(passed)\n    println(grade)\n}",
  "out": "Nia\n19\n3.75 (decimal formatting may vary)\ntrue\nA",
  "steps": [
   "The colon adds an explicit type annotation.",
   "String stores the name; Int64 stores an integer age.",
   "Float64 represents a fractional GPA.",
   "Bool and Rune use literal forms distinct from String."
  ],
  "trap": "Do not assign -1 to UInt8 or 200 to Int8. true is not \"true\"; r'A' is not \"A\".",
  "qs": [
   {
    "question": "What is the UInt8 range?",
    "correct": "0 to 255",
    "options": [
     "-128 to 127",
     "0 to 256",
     "0 to 255"
    ],
    "why": "Eight bits allow 256 distinct values."
   },
   {
    "question": "What is the only Unit value?",
    "correct": "()",
    "options": [
     "false",
     "()",
     "0"
    ],
    "why": "Unit has exactly one value."
   }
  ],
  "task": "Declare a sensor record: location, 27.5 temperature, 1024 reading, active true, Rune S. Print each value.",
  "hint": "Use annotations and appropriate literal forms.",
  "expected": "Lab A\n27.5\n1024\ntrue\nS",
  "ref": "basic_data_type/integer.html"
 },
 {
  "id": "1.4",
  "c": 1,
  "n": 4,
  "t": "Type inference, casting & parsing",
  "g": "Convert numbers and text without type mismatches.",
  "terms": [
   [
    "Type inference",
    "The compiler determines a type from context."
   ],
   [
    "Type annotation",
    "An explicit type declaration."
   ],
   [
    "Static typing",
    "Type checking performed during compilation."
   ],
   [
    "Casting",
    "An explicit numeric conversion."
   ],
   [
    "Parsing",
    "Reading a text representation into a value."
   ],
   [
    "Truncation",
    "Discarding the fractional part toward zero."
   ],
   [
    "Concatenation",
    "Joining strings."
   ],
   [
    "Interpolation",
    "Embedding an expression in a string."
   ]
  ],
  "analogy": "Parsing reads the number on a receipt; casting changes the representation of a number already understood.",
  "theory": [
   "An unconstrained integer literal 10 is normally Int64; 3.5 is Float64. Suffixes such as i8, i16, u8, f32 choose types. Numeric conversion: Float64(x), Int64(x); text-to-number: Int64.parse(s), Float64.parse(s) from std.convert; number-to-text: x.toString().",
   "Conversion creates a new value, not a new type for an existing binding. Match the numeric operand types. Int64(8.99) yields 8, not 9. Float64(7/2) converts the already truncated 3; Float64(7)/2.0 gives 3.5.",
   "Parsing may fail for invalid numeric text. Handle this with validation and exceptions. String interpolation embeds values using ${name}."
  ],
  "code": "import std.convert.*\n\nmain() {\n    let powerText = \"750\"\n    let power = Float64.parse(powerText)\n    let duration = 8\n    let energy = power * Float64(duration) / 1000.0\n    println(\"Energy: ${energy} kWh\")\n    println(Int64(8.99))\n    println(\"10\" + \"5\")\n}",
  "out": "Energy: 6.0 kWh (decimal formatting may vary)\n8\n105",
  "steps": [
   "powerText is a String, power is a Float64.",
   "duration is inferred as Int64; convert it to Float64 before multiplying.",
   "Calculate energy once and interpolate it.",
   "Int64 truncates the fractional part; + joins two strings."
  ],
  "trap": "var x = \"5\" followed by x = Int64.parse(x) is invalid; x remains String. Use a new binding. Avoid parsing the same text repeatedly.",
  "qs": [
   {
    "question": "What is Float64(15 / 4)?",
    "correct": "3.0",
    "options": [
     "4.0",
     "3.0",
     "3.75"
    ],
    "why": "Integer division happens before casting."
   },
   {
    "question": "How do you parse a String into Int64?",
    "correct": "Int64.parse(x)",
    "options": [
     "Int64.parse(x)",
     "Int64(x) for text",
     "x.toString()"
    ],
    "why": "Parsing reads numeric text."
   }
  ],
  "task": "Calculate resistance V/I using V=\"15\" and I=\"4\"; print the precise value and the converted Int64.",
  "hint": "Parse both strings as Float64 before dividing.",
  "expected": "3.75\n3",
  "ref": ""
 },
 {
  "id": "1.5",
  "c": 1,
  "n": 5,
  "t": "Arithmetic & assignment operators",
  "g": "Trace arithmetic operations and variable updates.",
  "terms": [
   [
    "Operand",
    "A value used by an operator."
   ],
   [
    "Expression",
    "A construct that produces a value."
   ],
   [
    "Modulo",
    "The remainder of division."
   ],
   [
    "Compound assignment",
    "An operation that also updates its left operand."
   ],
   [
    "Precedence",
    "The priority of operators."
   ],
   [
    "Associativity",
    "The rule controlling how operators of equal precedence group."
   ]
  ],
  "analogy": "Compound assignment is like a calculator that stores its result in the same memory slot.",
  "theory": [
   "+, -, *, /, %, ** represent addition, subtraction, multiplication, division, remainder and exponentiation. Do not use ^ for exponentiation. For integer powers, use the exponent type required by the base, for example UInt64 with Int64.",
   "For a simple variable, x += 5 is equivalent to x = x + 5. -=, *=, /= and %= also reassign the value. Postfix x++ and x-- modify x and produce Unit rather than an integer result.",
   "Parentheses alter grouping. Exponentiation precedes multiplication, division and remainder, which precede addition and subtraction. Test evenness with x % 2 == 0."
  ],
  "code": "main() {\n    var x = 20\n    x += 10\n    x *= 2\n    x -= 15\n    x /= 4\n    println(x)\n    println(x % 3)\n}",
  "out": "11\n2",
  "steps": [
   "x starts at 20; += 10 yields 30.",
   "*= 2 yields 60; -= 15 yields 45.",
   "Integer 45 / 4 yields 11.",
   "11 % 3 yields 2."
  ],
  "trap": "Do not update let with compound assignment. % is remainder, not percentage. 10 + 2 * 3 = 16; (10 + 2) * 3 = 36.",
  "qs": [
   {
    "question": "What is 17 % 5?",
    "correct": "2",
    "options": [
     "2",
     "3",
     "3.4"
    ],
    "why": "17 = 3×5 + 2."
   },
   {
    "question": "What is the result type of x++?",
    "correct": "Unit",
    "options": [
     "Int64 containing the original value",
     "Bool",
     "Unit"
    ],
    "why": "Postfix increment changes x and produces Unit."
   }
  ],
  "task": "Start with 100000, subtract 25000, add 50000, then split among five people using compound assignment.",
  "hint": "Follow the operation order; use integers.",
  "expected": "25000",
  "ref": "basic_data_type/basic_operators.html"
 },
 {
  "id": "1.6",
  "c": 1,
  "n": 6,
  "t": "Bool, comparisons & short-circuiting",
  "g": "Build logical decisions without unnecessary branches.",
  "terms": [
   [
    "Boolean",
    "A truth value, true or false."
   ],
   [
    "Comparison",
    "An operation comparing two values."
   ],
   [
    "AND",
    "True only when both operands are true."
   ],
   [
    "OR",
    "True when at least one operand is true."
   ],
   [
    "NOT",
    "Logical negation."
   ],
   [
    "Short-circuit",
    "Skipping the right operand when the result is already known."
   ]
  ],
  "analogy": "AND is like switches in series, OR like parallel switches, NOT like an inverter.",
  "theory": [
   "== checks equality, != inequality, and > < >= <= compare order. All produce Bool. = assigns a value instead of comparing.",
   "A && B is true only when both are true. A || B is true when at least one is true. !A negates A. false && B and true || B do not evaluate B, which can prevent an invalid operation.",
   "Store comparison results directly, e.g. let sufficient = money >= bill. An if/else returning true or false is usually unnecessary."
  ],
  "code": "main() {\n    let money = 75000\n    let bill = 75000\n    let sufficient = money >= bill\n    let even = bill % 2 == 0\n    let b = 0\n    println(sufficient && even)\n    println(b != 0 && 10 / b > 2)\n}",
  "out": "true\nfalse",
  "steps": [
   "The money exactly equals the bill, so it is sufficient.",
   "The remainder of bill / 2 is zero; the bill is even.",
   "Both conditions are true, so AND is true.",
   "b != 0 is false; 10 / b is never executed."
  ],
  "trap": "bill % 2 is a number, not Bool. Compare it with == 0. Use >= to accept exact payment.",
  "qs": [
   {
    "question": "What is true || false?",
    "correct": "true",
    "options": [
     "false",
     "1",
     "true"
    ],
    "why": "OR requires at least one true operand."
   },
   {
    "question": "In false && otherCondition, is otherCondition evaluated?",
    "correct": "No",
    "options": [
     "Only for a negative number",
     "No",
     "Always"
    ],
    "why": "Short-circuit AND stops at false."
   }
  ],
  "task": "Print eligibility and its negation for score 85 and attendance 90, with minimums 75 and 80.",
  "hint": "Use >=, && and !.",
  "expected": "true\nfalse",
  "ref": "basic_data_type/basic_operators.html"
 },
 {
  "id": "1.7",
  "c": 1,
  "n": 7,
  "t": "Bitwise operations & number systems",
  "g": "Apply binary AND, OR, XOR and shifts.",
  "terms": [
   [
    "Binary",
    "Base-two number representation."
   ],
   [
    "Bitwise",
    "An operation on individual bits of an integer."
   ],
   [
    "XOR",
    "A bit operation whose result is 1 when the two bits differ."
   ],
   [
    "Bit mask",
    "An integer representing a collection of flags."
   ],
   [
    "Shift",
    "Moving bits to the left or right."
   ]
  ],
  "analogy": "Bits are like switches. The positions carry weights 1, 2, 4, 8 and so on; each may represent a device status.",
  "theory": [
   "10 = 1010₂ (8+2); 6 = 0110₂ (4+2). AND (&) gives 0010, OR (|) 1110, XOR (^) 1100. AND needs two 1s, OR needs at least one, XOR needs different bits.",
   "! complements integer bits in Cangjie. For two's-complement signed integers, !x = −x−1. << shifts left and >> shifts right; for nonnegative values without overflow, shifting left by one multiplies by two and right divides by two.",
   "Masks 1,2,4 can represent a lamp, fan, and AC. A & mask tests, A | mask sets, A ^ mask toggles. Logical && and || are not bitwise operations."
  ],
  "code": "main() {\n    let a = 10\n    let b = 6\n    println(a & b)\n    println(a | b)\n    println(a ^ b)\n    println(5 << 2)\n    println(20 >> 2)\n}",
  "out": "2\n14\n12\n20\n5",
  "steps": [
   "Align 1010 and 0110.",
   "AND gives 0010 = 2.",
   "OR gives 1110 = 14; XOR gives 1100 = 12.",
   "5 << 2 yields 10100; 20 >> 2 yields 5."
  ],
  "trap": "^ is not exponentiation. x ^ x = 0; x & 1 tests the least significant bit. Shifts can overflow.",
  "qs": [
   {
    "question": "What is 12 & 10?",
    "correct": "8",
    "options": [
     "6",
     "8",
     "14"
    ],
    "why": "1100 AND 1010 = 1000."
   },
   {
    "question": "What is 15 ^ 9?",
    "correct": "6",
    "options": [
     "6",
     "24",
     "15"
    ],
    "why": "1111 XOR 1001 = 0110."
   }
  ],
  "task": "Smart home: state 5 (lamp and AC). Turn on the fan with mask 2, then toggle the lamp with mask 1. Print both states.",
  "hint": "Use | then ^ and store each result.",
  "expected": "7\n6",
  "ref": "basic_data_type/basic_operators.html"
 },
 {
  "id": "1.8",
  "c": 1,
  "n": 8,
  "t": "Mini-project: electricity billing",
  "g": "Integrate types, conversions, arithmetic and Boolean status.",
  "terms": [
   [
    "Requirement",
    "A condition a system must satisfy."
   ],
   [
    "Hardcoding",
    "Embedding a fixed value that should come from data."
   ],
   [
    "Redundancy",
    "Unnecessary repetition."
   ],
   [
    "Edge case",
    "A case at the boundary of the input domain."
   ],
   [
    "Wh",
    "Watt-hour, a unit of energy."
   ]
  ],
  "analogy": "A bill is like a receipt: multiply consumption by the unit price and add a fixed fee.",
  "theory": [
   "AC 750 W × 8 h = 6000 Wh; computer 250 × 6 = 1500 Wh; lamp 40 × 12 = 480 Wh. Daily total is 7980 Wh; monthly total is 239400 Wh = 239.4 kWh. Cost 239.4 × 1500 = 359100; add administration 5000.",
   "Use integer Wh to preserve exact arithmetic for integer measurements. Multiply before dividing, and define a rounding policy for fractional rupiah. If using Float64, convert Int64 operands explicitly.",
   "Reuse computed results and test affordability with >=. This is a billing simulation, not a real transaction."
  ],
  "code": "import std.convert.*\nmain() {\n    let ac = Int64.parse(\"750\")\n    let pc = Int64.parse(\"250\")\n    let lamp = Int64.parse(\"40\")\n    let days = 30\n    let rate = Int64.parse(\"1500\")\n    let wh = ac * 8 + pc * 6 + lamp * 12\n    var bill = wh * days * rate / 1000\n    bill += 5000\n    let budget = 400000\n    println(bill)\n    println(budget - bill)\n    println(budget >= bill)\n}",
  "out": "364100\n35900\ntrue",
  "steps": [
   "Parse watts and tariff from text.",
   "Compute daily Wh as 7980.",
   "Multiply by days and tariff, then divide by 1000; add the fee.",
   "Compare the total 364100 with a 400000 budget; remainder 35900."
  ],
  "trap": "Do not multiply daily energy by tariff alone when the bill is monthly. Compare the budget with the full bill, not an unrelated hardcoded number.",
  "qs": [
   {
    "question": "How many kWh are 7980 Wh?",
    "correct": "7.98 kWh",
    "options": [
     "7.98 kWh",
     "7980 kWh",
     "79.8 kWh"
    ],
    "why": "Divide Wh by 1000."
   },
   {
    "question": "If budget equals the final bill, is it sufficient?",
    "correct": "Yes: use >=",
    "options": [
     "No: use >",
     "Only if the bill is odd",
     "Yes: use >="
    ],
    "why": "Exact payment is sufficient."
   }
  ],
  "task": "Add a fan of 60 W operating 5 hours daily; recompute the monthly total and affordability.",
  "hint": "Add 300 Wh/day to the previous consumption.",
  "expected": "248.4 kWh; bill 377600; remaining 22400; true.",
  "ref": ""
 },
 {
  "id": "2.1",
  "c": 2,
  "n": 1,
  "t": "If, else & else if",
  "g": "Select actions using conditions and boundary checks.",
  "terms": [
   [
    "Control flow",
    "The order in which instructions execute."
   ],
   [
    "Condition",
    "An expression that evaluates to Bool."
   ],
   [
    "Branch",
    "One path selected by a condition."
   ],
   [
    "Nested conditional",
    "A conditional placed inside another conditional."
   ],
   [
    "Boundary",
    "A limiting value that must be tested."
   ]
  ],
  "analogy": "Think of a gate: a condition decides which path opens.",
  "theory": [
   "if evaluates a Bool condition. else if tests the next condition only if earlier branches failed. else handles all remaining cases.",
   "Order matters: validate invalid inputs first, then test the highest score boundary before lower ones. For a single decision, make branches mutually exclusive.",
   "Use >= when the boundary is included, > when excluded. Test 0, 75, 85 and 100, plus invalid values."
  ],
  "code": "main() {\n    let score = 85\n    if (score < 0 || score > 100) {\n        println(\"Invalid\")\n    } else if (score >= 85) {\n        println(\"A\")\n    } else if (score >= 75) {\n        println(\"B\")\n    } else {\n        println(\"Remedial\")\n    }\n}",
  "out": "A",
  "steps": [
   "Check whether 85 is outside 0..100; false.",
   "Test score >= 85; true.",
   "Print A.",
   "Later branches are skipped."
  ],
  "trap": "If score >=75 comes before score >=85, a score of 90 might incorrectly receive B.",
  "qs": [
   {
    "question": "What grade does score 85 receive?",
    "correct": "A",
    "options": [
     "A",
     "B",
     "Invalid"
    ],
    "why": "The condition score >= 85 includes 85."
   },
   {
    "question": "When does else run?",
    "correct": "When all previous conditions are false",
    "options": [
     "Before if",
     "After every branch",
     "When all previous conditions are false"
    ],
    "why": "else is the fallback."
   }
  ],
  "task": "Add grade C for 60..74 and test 59, 60, 74, 75, 85 and 101.",
  "hint": "Validate input first; put grade boundaries in descending order.",
  "expected": "Remedial, C, C, B, A, Invalid.",
  "ref": ""
 },
 {
  "id": "2.2",
  "c": 2,
  "n": 2,
  "t": "Match & ranges",
  "g": "Use pattern-based selection and inclusive/exclusive ranges.",
  "terms": [
   [
    "Match",
    "A construct that selects a branch by matching a pattern."
   ],
   [
    "Case",
    "A matching branch in a match expression."
   ],
   [
    "Wildcard",
    "The _ pattern that accepts remaining possibilities."
   ],
   [
    "Range",
    "An interval with a start and end."
   ],
   [
    "Inclusive",
    "Including a boundary."
   ],
   [
    "Exclusive",
    "Excluding a boundary."
   ]
  ],
  "analogy": "A menu maps a choice to a specific service; a range specifies which numbered steps to visit.",
  "theory": [
   "match compares a value with patterns. Each case uses => for its result or action. The wildcard _ handles unmatched values.",
   "0..3 includes 0,1,2; 0..=3 also includes 3. The half-open range works well with array sizes because the final index is size−1.",
   "Use match for discrete choices and if for general Boolean conditions; use range-based for loops for repeated integer steps."
  ],
  "code": "main() {\n    let menu = 2\n    match (menu) {\n        case 1 => println(\"Add\")\n        case 2 => println(\"View\")\n        case _ => println(\"Invalid\")\n    }\n    for (i in 0..3) {\n        println(i)\n    }\n}",
  "out": "View\n0\n1\n2",
  "steps": [
   "menu=2; match finds case 2.",
   "Print View.",
   "Loop starts at 0 and stops before 3.",
   "Print 0,1,2."
  ],
  "trap": "Do not mistake .. for ..=. If the end is size, inclusive indexing is invalid.",
  "qs": [
   {
    "question": "What is printed by case 2?",
    "correct": "View",
    "options": [
     "Add",
     "Invalid",
     "View"
    ],
    "why": "Only the matching branch runs."
   },
   {
    "question": "Which range yields 0,1,2?",
    "correct": "0..3",
    "options": [
     "1..3",
     "0..3",
     "0..=3"
    ],
    "why": "The upper bound is excluded."
   }
  ],
  "task": "Build a menu for 1: Deposit, 2: Withdraw, 3: Balance, any other choice: Invalid.",
  "hint": "Use match and a wildcard fallback.",
  "expected": "For 3: Balance.",
  "ref": "basic_data_type/range.html"
 },
 {
  "id": "2.3",
  "c": 2,
  "n": 3,
  "t": "For, while & do-while",
  "g": "Choose loops and trace state updates.",
  "terms": [
   [
    "Iteration",
    "One execution of a loop body."
   ],
   [
    "Counter",
    "A variable that tracks how many times a loop has run."
   ],
   [
    "Accumulator",
    "A variable that stores a cumulative result."
   ],
   [
    "Infinite loop",
    "A loop that never reaches its stop condition."
   ],
   [
    "Termination",
    "The end of an execution or loop."
   ]
  ],
  "analogy": "A for loop follows a numbered checklist. A while loop continues while a condition holds, and do-while checks the condition after working once.",
  "theory": [
   "for is convenient for a known range or iterable collection. while checks its condition before every iteration. do-while executes its body at least once, then checks the condition.",
   "Initialize accumulators before the loop. Ensure a while condition can become false: update the counter or break on a valid event.",
   "Trace values manually before running nested or conditional loops."
  ],
  "code": "main() {\n    var total = 0\n    for (i in 1..=5) {\n        total += i\n    }\n    println(total)\n    var n = 3\n    while (n > 0) {\n        println(n)\n        n -= 1\n    }\n    do {\n        n += 1\n    } while (n < 2)\n    println(n)\n}",
  "out": "15\n3\n2\n1\n2",
  "steps": [
   "Sum 1+2+3+4+5 = 15.",
   "while starts n=3, prints 3,2,1 and ends at 0.",
   "do-while increments n before testing n<2.",
   "After two iterations, n=2."
  ],
  "trap": "An unchanged counter may cause an infinite loop. Use var for values that are updated.",
  "qs": [
   {
    "question": "Which loop always executes its body at least once?",
    "correct": "do-while",
    "options": [
     "for",
     "do-while",
     "while"
    ],
    "why": "Its condition is checked after the body."
   },
   {
    "question": "What is the accumulator after adding 1..=5?",
    "correct": "15",
    "options": [
     "15",
     "10",
     "5"
    ],
    "why": "The range includes 5."
   }
  ],
  "task": "Find the sum of even numbers from 2 to 10; use for and then while.",
  "hint": "Increase by two or use a modulo test.",
  "expected": "30",
  "ref": ""
 },
 {
  "id": "2.4",
  "c": 2,
  "n": 4,
  "t": "Break, continue & nested loops",
  "g": "Control iteration and trace a two-dimensional pattern.",
  "terms": [
   [
    "Break",
    "Stops the nearest loop immediately."
   ],
   [
    "Continue",
    "Skips the remainder of the current iteration."
   ],
   [
    "Nested loop",
    "A loop inside another loop."
   ],
   [
    "Inner loop",
    "The nested loop executed within an outer loop."
   ]
  ],
  "analogy": "At a checkpoint, break exits the whole line of work; continue skips the current item and proceeds.",
  "theory": [
   "break exits the closest loop. continue skips the remaining statements in the current iteration.",
   "Nested loops repeat the inner loop for each outer iteration. If the outer loop has r iterations and the inner c, a full traversal executes r×c inner operations.",
   "Use nested loops for grids and patterns; avoid unnecessary quadratic work for large input."
  ],
  "code": "main() {\n    for (i in 1..=10) {\n        if (i == 7) { break }\n        if (i % 2 == 0) { continue }\n        println(i)\n    }\n    for (row in 1..=2) {\n        for (col in 1..=3) {\n            print(\"*\")\n        }\n        println(\"\")\n    }\n}",
  "out": "1\n3\n5\n***\n***",
  "steps": [
   "i=1,3,5 are printed; even values are skipped.",
   "At i=7, break ends the loop.",
   "The outer row loop runs twice; the inner column loop prints three stars.",
   "println(\"\") moves to the next line."
  ],
  "trap": "break inside an inner loop does not automatically exit its outer loop.",
  "qs": [
   {
    "question": "What does continue do?",
    "correct": "Skips to the next iteration",
    "options": [
     "Skips to the next iteration",
     "Stops every loop",
     "Restarts the program"
    ],
    "why": "The current iteration ends but the loop continues."
   },
   {
    "question": "How many stars are printed by a 2×3 grid?",
    "correct": "6",
    "options": [
     "5",
     "3",
     "6"
    ],
    "why": "2 rows × 3 columns."
   }
  ],
  "task": "Print odd numbers below 10 except 5, then a 3×4 rectangle of stars.",
  "hint": "Use continue for excluded values and a nested loop for the rectangle.",
  "expected": "1, 3, 7, 9; 12 stars.",
  "ref": ""
 },
 {
  "id": "2.5",
  "c": 2,
  "n": 5,
  "t": "User input & validation",
  "g": "Read input, parse numbers and verify the allowed range.",
  "terms": [
   [
    "Input",
    "Data supplied by a user or another process."
   ],
   [
    "Standard input",
    "The default input stream available to a program."
   ],
   [
    "Validation",
    "Checking whether supplied data meets requirements."
   ],
   [
    "EOF",
    "End of file or input stream."
   ],
   [
    "Fallback",
    "A default value or action if a value is unavailable."
   ]
  ],
  "analogy": "A sensor sends a reading, but you must check its format and range before trusting it.",
  "theory": [
   "Import std.env.* and std.convert.* for the example. getStdIn().readln() reads a line; ?? supplies a fallback when the option is empty. Parse numeric text with Int64.parse.",
   "Validation includes both the format (numeric text) and domain (hours 0..24). The example assumes numeric input; invalid text may throw an exception, which is covered later.",
   "For online judges, use exactly the specified input and output format. Do not print prompts unless required."
  ],
  "code": "import std.env.*\nimport std.convert.*\n\nmain() {\n    let text = getStdIn().readln() ?? \"0\"\n    let hours = Int64.parse(text)\n    if (hours >= 0 && hours <= 24) {\n        println(\"Valid\")\n    } else {\n        println(\"Invalid\")\n    }\n}",
  "out": "Example input: 8\nOutput: Valid\nInput: 25 → Invalid",
  "steps": [
   "Read the input line as text.",
   "Parse it to an integer hours.",
   "Check both limits with &&.",
   "For input 8 print Valid, for 25 print Invalid."
  ],
  "trap": "A nonnumeric line can fail while parsing. A fallback for EOF does not automatically validate text.",
  "qs": [
   {
    "question": "What type is a line of standard input before parsing?",
    "correct": "String (or an Option containing it)",
    "options": [
     "Int64 always",
     "Rune only",
     "String (or an Option containing it)"
    ],
    "why": "The input API supplies text."
   },
   {
    "question": "What does the condition hours >= 0 && hours <= 24 ensure?",
    "correct": "Hours lie in the allowed range",
    "options": [
     "Hours are always positive",
     "Hours lie in the allowed range",
     "Hours are always even"
    ],
    "why": "Both boundaries must hold."
   }
  ],
  "task": "Read a score; validate its range 0..100 and print Accepted or Invalid. Then handle nonnumeric input in the exception lesson.",
  "hint": "Parse text, then compare both boundaries.",
  "expected": "85 → Accepted; 101 → Invalid.",
  "ref": "https://docs.cangjie-lang.cn/en/docs/1.0.0/libs/std/env/env_samples/env_sample.html"
 },
 {
  "id": "3.1",
  "c": 3,
  "n": 1,
  "t": "Functions, parameters & return values",
  "g": "Define and call reusable computation functions.",
  "terms": [
   [
    "Function",
    "A named block of reusable code."
   ],
   [
    "Parameter",
    "A named input declared in a function definition."
   ],
   [
    "Argument",
    "The value supplied in a function call."
   ],
   [
    "Return type",
    "The type a function promises to return."
   ],
   [
    "Return value",
    "The result actually returned to the caller."
   ],
   [
    "Function call",
    "Invoking a function with its arguments."
   ]
  ],
  "analogy": "A function is a machine: inputs go in, a computation happens, and a result comes out.",
  "theory": [
   "Declare functions with func name(parameters): ReturnType. The parameter types and return type describe the function contract. return supplies the result and exits that call.",
   "A function returning Unit performs a task without a meaningful result, e.g. printing. Keep calculation and display separate to make functions reusable.",
   "The compiler checks argument types and the declared return type."
  ],
  "code": "func calculatePower(v: Float64, i: Float64): Float64 {\n    return v * i\n}\nfunc displayPower(p: Float64): Unit {\n    println(\"Power: ${p} W\")\n}\nmain() {\n    let p = calculatePower(220.0, 5.0)\n    displayPower(p)\n}",
  "out": "Power: 1100 W (decimal formatting may vary)",
  "steps": [
   "calculatePower(220.0,5.0) receives voltage and current.",
   "return v*i computes 1100.",
   "main stores the result in p.",
   "displayPower prints it and returns Unit."
  ],
  "trap": "Do not confuse the return value with printed output. A print-only function cannot be used as a numeric result.",
  "qs": [
   {
    "question": "What is the result of calculatePower(220.0,5.0)?",
    "correct": "1100.0",
    "options": [
     "225.0",
     "44.0",
     "1100.0"
    ],
    "why": "Power equals voltage times current."
   },
   {
    "question": "A print-only function commonly has what return type?",
    "correct": "Unit",
    "options": [
     "String always",
     "Unit",
     "Float64 always"
    ],
    "why": "Unit has no meaningful numeric result."
   }
  ],
  "task": "Define resistance(v: Float64, i: Float64): Float64; test 15.0 and 4.0.",
  "hint": "Check that i is nonzero before calling the function.",
  "expected": "3.75 ohms.",
  "ref": "basic_programming_concepts/function.html"
 },
 {
  "id": "3.2",
  "c": 3,
  "n": 2,
  "t": "Scope, default parameters & overloading",
  "g": "Use functions with different signatures and default arguments.",
  "terms": [
   [
    "Local scope",
    "The region inside a block or function where a local name is valid."
   ],
   [
    "Global scope",
    "The outer program or package scope."
   ],
   [
    "Signature",
    "A function's name and relevant parameter types."
   ],
   [
    "Overloading",
    "Multiple functions with the same name and distinct signatures."
   ],
   [
    "Named parameter",
    "A parameter passed by its declared label."
   ],
   [
    "Default parameter",
    "A fallback argument used when the caller omits it."
   ]
  ],
  "analogy": "A calculator offers several area formulas under one name, choosing the right formula by the number and types of inputs.",
  "theory": [
   "Local bindings are available in their enclosing block. Avoid unnecessary global mutable state.",
   "Overloading lets area(s) compute a square and area(p,l) compute a rectangle. The compiler resolves calls from their argument signatures.",
   "A named parameter with a default uses syntax such as rate!: Int64 = 1500, and a caller can override it with rate: 2000."
  ],
  "code": "func area(s: Int64): Int64 {\n    return s * s\n}\nfunc area(p: Int64, l: Int64): Int64 {\n    return p * l\n}\nfunc cost(energy: Int64, rate!: Int64 = 1500): Int64 {\n    return energy * rate\n}\nmain() {\n    println(area(4))\n    println(area(4, 5))\n    println(cost(10))\n    println(cost(10, rate: 2000))\n}",
  "out": "16\n20\n15000\n20000",
  "steps": [
   "area(4) returns 16 from the one-argument function.",
   "area(4,5) returns 20 from the two-argument function.",
   "cost(10) uses the default rate 1500.",
   "cost(10, rate:2000) returns 20000."
  ],
  "trap": "Overloads must be distinguishable; return type alone is not a good way to resolve an ambiguous call.",
  "qs": [
   {
    "question": "What does area(4,5) return?",
    "correct": "20",
    "options": [
     "9",
     "20",
     "16"
    ],
    "why": "The two-argument overload multiplies length and width."
   },
   {
    "question": "What is cost(10) using the default rate?",
    "correct": "15000",
    "options": [
     "15000",
     "20000",
     "10"
    ],
    "why": "10 × 1500."
   }
  ],
  "task": "Write overloads for add(a,b) and add(a,b,c), then test 4,5 and 4,5,6.",
  "hint": "Distinguish them by the argument count.",
  "expected": "9, 15.",
  "ref": ""
 },
 {
  "id": "3.3",
  "c": 3,
  "n": 3,
  "t": "Recursion & call stack",
  "g": "Solve repeated subproblems with a terminating function.",
  "terms": [
   [
    "Recursion",
    "A function calling itself directly or indirectly."
   ],
   [
    "Base case",
    "A condition that returns without another recursive call."
   ],
   [
    "Recursive case",
    "A case that calls the function on a smaller subproblem."
   ],
   [
    "Call stack",
    "The structure tracking active function calls."
   ],
   [
    "Overflow",
    "A value exceeding the representable numeric range."
   ]
  ],
  "analogy": "Opening nested boxes requires reaching the smallest box first; then you close the boxes in reverse order.",
  "theory": [
   "A recursive function needs a base case and a recursive step that moves toward it. Factorial n! = n×(n−1)!, with 0!=1.",
   "Calls wait on the call stack until their recursive result is available. Excessive recursion may exhaust the stack; large factorials may overflow Int64.",
   "Compare iterative and recursive approaches. Recursion often fits trees and divide-and-conquer, while iteration may use less stack memory."
  ],
  "code": "func factorial(n: Int64): Int64 {\n    if (n <= 1) {\n        return 1\n    }\n    return n * factorial(n - 1)\n}\nmain() {\n    println(factorial(4))\n}",
  "out": "24",
  "steps": [
   "factorial(4) waits for factorial(3).",
   "Each call reduces n until 1.",
   "Base case returns 1.",
   "Returns unwind: 2×1=2; 3×2=6; 4×6=24."
  ],
  "trap": "The example assumes nonnegative n. Without a base case, recursion may not terminate.",
  "qs": [
   {
    "question": "What is the factorial base case for nonnegative n?",
    "correct": "n <= 1",
    "options": [
     "n <= 1",
     "n > 1",
     "n % 2 == 0"
    ],
    "why": "The base case returns 1."
   },
   {
    "question": "What is factorial(5)?",
    "correct": "120",
    "options": [
     "25",
     "15",
     "120"
    ],
    "why": "5×4×3×2×1 = 120."
   }
  ],
  "task": "Implement factorial with a loop and compare to recursion for 0,4,5.",
  "hint": "Initialize accumulator to 1 and multiply i from 1 through n.",
  "expected": "1\n24\n120",
  "ref": ""
 },
 {
  "id": "3.4",
  "c": 3,
  "n": 4,
  "t": "Modularity & reusable functions",
  "g": "Separate computation, input and reporting for easy testing.",
  "terms": [
   [
    "Module",
    "A part of a program with a particular responsibility."
   ],
   [
    "Contract",
    "The preconditions, result and effects of an operation."
   ],
   [
    "Pure function",
    "A function with no outside state changes and consistent results for equal inputs."
   ],
   [
    "Side effect",
    "A change outside the return value, such as output."
   ],
   [
    "Test case",
    "An input and its expected result."
   ]
  ],
  "analogy": "A kitchen has separate stations for preparation, cooking and serving, so each part can be checked independently.",
  "theory": [
   "Small functions should have one responsibility. Separate input, calculation and output. Returning values lets functions feed into other functions.",
   "energyWh accepts nonnegative watts and hours; cost accepts Wh and rupiah per kWh. Explicit unit names and validation make the contract clear.",
   "Test normal, boundary and invalid cases. Avoid global var state that is difficult to trace."
  ],
  "code": "func energyWh(w: Int64, hours: Int64): Int64 {\n    return w * hours\n}\nfunc cost(wh: Int64, rate: Int64): Int64 {\n    return wh * rate / 1000\n}\nmain() {\n    let wh = energyWh(750, 8)\n    println(cost(wh, 1500))\n}",
  "out": "9000",
  "steps": [
   "energyWh returns 6000 Wh.",
   "cost receives Wh and tariff, returning 9000.",
   "main coordinates the calls and output."
  ],
  "trap": "The contract must account for truncation of fractional rupiah and prevent multiplication overflow.",
  "qs": [
   {
    "question": "Why are pure functions easier to test?",
    "correct": "Same inputs yield consistent results without side effects",
    "options": [
     "They are always faster",
     "They cannot have parameters",
     "Same inputs yield consistent results without side effects"
    ],
    "why": "They do not change outside state."
   },
   {
    "question": "What should calculation be separated from?",
    "correct": "Input and display",
    "options": [
     "Return types",
     "Input and display",
     "Parameter names"
    ],
    "why": "Separation enables independent tests."
   }
  ],
  "task": "Design an electrical calculator with power, resistance and energy functions; validate division by zero.",
  "hint": "Use Float64 and if to check the domain.",
  "expected": "Power 1100 W; R 44 ohms; energy 8.8 kWh for 8 hours.",
  "ref": ""
 },
 {
  "id": "4.1",
  "c": 4,
  "n": 1,
  "t": "Arrays & indexing",
  "g": "Store multiple values of the same type.",
  "terms": [
   [
    "Array",
    "A fixed-size ordered collection of elements."
   ],
   [
    "Index",
    "The position of an element, starting at zero."
   ],
   [
    "Bounds",
    "The valid limits of an index."
   ],
   [
    "Length",
    "The number of elements."
   ]
  ],
  "analogy": "Lockers are numbered 0 through 3; locker 4 does not exist when there are four lockers.",
  "theory": [
   "Array<Int64> stores integers. Use an array literal [..] and add an explicit type when required. Access elements using [i] and get the element count using size.",
   "Valid indices are 0 through size−1. Traversal means visiting each element. Use 0..size to exclude the upper bound."
  ],
  "code": "main() {\n    let values: Array<Int64> = [80, 90, 75, 95]\n    var total = 0\n    for (i in 0..values.size) {\n        total += values[i]\n    }\n    println(total)\n    println(total / values.size)\n}",
  "out": "340\n85",
  "steps": [
   "Start total at 0.",
   "i=0: total 80; i=1: 170.",
   "i=2: total 245; i=3: 340.",
   "Integer average 340/4=85."
  ],
  "trap": "Do not use 0..=values.size to index an array. Check for an empty array before dividing.",
  "qs": [
   {
    "question": "What is the last index of an array with size 4?",
    "correct": "3",
    "options": [
     "1",
     "3",
     "4"
    ],
    "why": "Indices start at zero."
   },
   {
    "question": "What is the complexity of a full traversal?",
    "correct": "O(n)",
    "options": [
     "O(n)",
     "O(1)",
     "O(n²)"
    ],
    "why": "Each element is visited once."
   }
  ],
  "task": "Find the minimum, maximum and average of [68,92,75,85].",
  "hint": "Initialize min and max from the first element, not zero.",
  "expected": "Min 68; max 92; average 80.",
  "ref": ""
 },
 {
  "id": "4.2",
  "c": 4,
  "n": 2,
  "t": "ArrayList & dynamic collections",
  "g": "Choose a collection whose size can change.",
  "terms": [
   [
    "Collection",
    "A data structure storing multiple elements."
   ],
   [
    "ArrayList",
    "An indexed list that can grow."
   ],
   [
    "Append",
    "Adding an element to the end of a list."
   ],
   [
    "Capacity",
    "The amount of allocated storage."
   ]
  ],
  "analogy": "An array is a fixed shelf; an ArrayList is a shelf that can be expanded.",
  "theory": [
   "Import std.collection.* for standard collections. ArrayList<T>() constructs an empty list; add appends an element. size reports the number of elements.",
   "Capacity growth generally gives amortized O(1) append; inserting in the middle can shift elements. Capacity and size are different."
  ],
  "code": "import std.collection.*\nmain() {\n    let data = ArrayList<Int64>()\n    data.add(12)\n    data.add(15)\n    data.add(18)\n    println(data.size)\n    println(data[1])\n}",
  "out": "3\n15",
  "steps": [
   "The list begins empty.",
   "Three add calls append 12,15,18.",
   "size is now 3.",
   "Index 1 contains 15."
  ],
  "trap": "A let binding to a collection does not necessarily make its contents immutable.",
  "qs": [
   {
    "question": "When is an ArrayList useful?",
    "correct": "When the element count changes",
    "options": [
     "When the element count changes",
     "When elements are prohibited",
     "When there is only one decimal number"
    ],
    "why": "A list can grow."
   },
   {
    "question": "What is data[1] after the example appends?",
    "correct": "15",
    "options": [
     "12",
     "18",
     "15"
    ],
    "why": "The first element is at index 0."
   }
  ],
  "task": "Append five readings to an ArrayList, then sum them.",
  "hint": "Traverse the indices 0..data.size.",
  "expected": "For [2,4,6,8,10]: 30.",
  "ref": ""
 },
 {
  "id": "4.3",
  "c": 4,
  "n": 3,
  "t": "HashMap, HashSet & frequency counts",
  "g": "Understand key-value lookup and membership.",
  "terms": [
   [
    "Key",
    "A unique identifier used to find data."
   ],
   [
    "Value",
    "Data associated with a key."
   ],
   [
    "Hashing",
    "Mapping a key to a storage position using a hash."
   ],
   [
    "Set",
    "A collection of unique elements."
   ]
  ],
  "analogy": "A dictionary maps a word to its definition. A set of attendance IDs contains each ID only once.",
  "theory": [
   "HashMap<K,V> associates keys and values. HashSet<T> stores unique members. Hash lookup has average O(1) cost, not a universal guarantee.",
   "When keys are small integers within a known range, an array of frequencies is a simple alternative. Use each key as an array index."
  ],
  "code": "main() {\n    let data = [1, 2, 1, 3, 2, 1]\n    let freq: Array<Int64> = [0, 0, 0, 0]\n    for (x in data) {\n        freq[x] += 1\n    }\n    println(freq[1])\n    println(freq[2])\n    println(freq[3])\n}",
  "out": "3\n2\n1",
  "steps": [
   "Allocate four count positions (0..3).",
   "For each x, increment freq[x].",
   "Count of 1 reaches three, 2 reaches two, 3 reaches one.",
   "Read the count at the index corresponding to the key."
  ],
  "trap": "A frequency array is safe only for valid in-range keys. Use a map for unrestricted keys and check the SDK API.",
  "qs": [
   {
    "question": "Which collection represents unique members?",
    "correct": "Set",
    "options": [
     "Float64",
     "Rune",
     "Set"
    ],
    "why": "A set represents unique membership."
   },
   {
    "question": "A HashMap connects what?",
    "correct": "Keys with values",
    "options": [
     "Only Strings with Runes",
     "Keys with values",
     "Only consecutive indices"
    ],
    "why": "A map associates each key with a value."
   }
  ],
  "task": "Count frequencies of keys 0..5 in [5,2,5,0,2,5].",
  "hint": "Create an array of six zeroes.",
  "expected": "0:1, 2:2, 5:3.",
  "ref": ""
 },
 {
  "id": "4.4",
  "c": 4,
  "n": 4,
  "t": "Tuples, matrices & nested arrays",
  "g": "Represent pairs and two-dimensional grids.",
  "terms": [
   [
    "Tuple",
    "A fixed-position group of values that may have different types."
   ],
   [
    "Matrix",
    "Two-dimensional data."
   ],
   [
    "Row",
    "A horizontal group of cells."
   ],
   [
    "Column",
    "A vertical group of cells."
   ]
  ],
  "analogy": "A seating chart has a row and column for each seat.",
  "theory": [
   "A tuple groups related attributes, for example (name, score). A grid can be represented using Array<Array<Int64>> or a flat array indexed by r*columns+c.",
   "A nested loop visits rows and columns; use each row's actual size to avoid invalid indexing."
  ],
  "code": "main() {\n    let grid: Array<Array<Int64>> = [[1, 2], [3, 4]]\n    var total = 0\n    for (r in 0..grid.size) {\n        for (c in 0..grid[r].size) {\n            total += grid[r][c]\n        }\n    }\n    println(total)\n}",
  "out": "10",
  "steps": [
   "r=0 visits 1 and 2.",
   "r=1 visits 3 and 4.",
   "The four cells sum to 10."
  ],
  "trap": "Nested arrays can have different row lengths; do not assume a rectangular grid unless specified.",
  "qs": [
   {
    "question": "What is grid[1][0]?",
    "correct": "3",
    "options": [
     "4",
     "3",
     "2"
    ],
    "why": "Second row, first column."
   },
   {
    "question": "A full r×c grid traversal costs?",
    "correct": "O(r*c)",
    "options": [
     "O(r*c)",
     "O(r+c)",
     "O(1)"
    ],
    "why": "There are r times c cells."
   }
  ],
  "task": "Sum the main diagonal of a 3×3 matrix containing 1..9.",
  "hint": "Use grid[i][i].",
  "expected": "15",
  "ref": ""
 },
 {
  "id": "4.5",
  "c": 4,
  "n": 5,
  "t": "Stacks, queues & strings",
  "g": "Understand LIFO, FIFO and text representation.",
  "terms": [
   [
    "Stack",
    "Last-in first-out (LIFO) collection."
   ],
   [
    "Queue",
    "First-in first-out (FIFO) collection."
   ],
   [
    "Push",
    "Adding an element to the top of a stack."
   ],
   [
    "Pop",
    "Removing the top element of a stack."
   ],
   [
    "Unicode",
    "A standard for identifying characters."
   ]
  ],
  "analogy": "A stack is like a pile of plates; a queue is like a line at a counter.",
  "theory": [
   "A stack is useful for undo and matching brackets. A queue is used for BFS. A simple implementation can use an array and top/head/tail pointers.",
   "String stores Unicode text. Do not equate UTF-8 byte count with character count. Rune represents one Unicode scalar value. State explicitly when a problem assumes ASCII-only input."
  ],
  "code": "main() {\n    let stack: Array<Int64> = [0, 0, 0]\n    var top = 0\n    stack[top] = 10\n    top += 1\n    stack[top] = 20\n    top += 1\n    top -= 1\n    println(stack[top])\n    top -= 1\n    println(stack[top])\n}",
  "out": "20\n10",
  "steps": [
   "top indicates the number of elements.",
   "Push 10 at index 0; push 20 at index 1.",
   "Pop decrements top, then accesses the element.",
   "20 leaves before 10."
  ],
  "trap": "Check for an empty stack before pop and available capacity before push.",
  "qs": [
   {
    "question": "What order does a stack pop after pushing 10,20?",
    "correct": "20 then 10",
    "options": [
     "20 then 10",
     "10 then 20",
     "Random order"
    ],
    "why": "A stack is LIFO."
   },
   {
    "question": "Which structure suits BFS?",
    "correct": "Queue",
    "options": [
     "Stack only",
     "Float64",
     "Queue"
    ],
    "why": "BFS visits nodes using FIFO."
   }
  ],
  "task": "Simulate a three-customer queue by moving head after each service.",
  "hint": "Store arrival order in an array; head starts at zero.",
  "expected": "Customer 1, 2, 3.",
  "ref": ""
 },
 {
  "id": "5.1",
  "c": 5,
  "n": 1,
  "t": "Enum: finite choices",
  "g": "Represent status values safely.",
  "terms": [
   [
    "Enum",
    "A type with predefined variants."
   ],
   [
    "Variant",
    "One possible case of an enum."
   ],
   [
    "Pattern",
    "A data shape that can be matched."
   ]
  ],
  "analogy": "A traffic light has red, yellow or green; arbitrary values are not valid statuses.",
  "theory": [
   "Declare an enum with variants separated by |. An enum models discrete choices better than arbitrary strings. match selects an action according to the variant.",
   "Variants may carry associated data (payloads); consider all possible variants when matching."
  ],
  "code": "enum Status {\n    | Pending\n    | Paid\n    | Cancelled\n}\nmain() {\n    let s = Status.Paid\n    match (s) {\n        case Status.Pending => println(\"Pending\")\n        case Status.Paid => println(\"Paid\")\n        case Status.Cancelled => println(\"Cancelled\")\n    }\n}",
  "out": "Paid",
  "steps": [
   "Declare three status variants.",
   "s is Paid.",
   "match finds the corresponding variant.",
   "Paid prints Paid."
  ],
  "trap": "Avoid free-form strings for statuses when a fixed enum is appropriate.",
  "qs": [
   {
    "question": "What is an enum suited for?",
    "correct": "A limited set of order statuses",
    "options": [
     "A limited set of order statuses",
     "All continuous voltages",
     "Unlimited random numbers"
    ],
    "why": "The allowed variants are known."
   },
   {
    "question": "If s is Paid, what prints?",
    "correct": "Paid",
    "options": [
     "Cancelled",
     "Pending",
     "Paid"
    ],
    "why": "The Paid branch matches."
   }
  ],
  "task": "Add a Shipped variant and the corresponding match branch.",
  "hint": "Update the enum and match together.",
  "expected": "Shipped.",
  "ref": ""
 },
 {
  "id": "5.2",
  "c": 5,
  "n": 2,
  "t": "Option<T> & missing values",
  "g": "Handle results that may be absent.",
  "terms": [
   [
    "Option<T>",
    "A type representing the presence or absence of a value."
   ],
   [
    "Some",
    "The variant containing a value."
   ],
   [
    "None",
    "The variant containing no value."
   ],
   [
    "Unwrap",
    "Extracting a value from its wrapper."
   ]
  ],
  "analogy": "A parcel box may contain something or be empty; look before taking the item.",
  "theory": [
   "Cangjie uses Option<T> to express the possibility of no value. Some(v) contains a value, while None represents absence.",
   "Pattern matching safely handles both cases. Avoid a sentinel such as −1 when it could also be valid data."
  ],
  "code": "func findValue(available: Bool): Option<Int64> {\n    if (available) {\n        return Some(90)\n    }\n    return None\n}\nmain() {\n    let value = findValue(true)\n    match (value) {\n        case Some(x) => println(x)\n        case None => println(\"Not found\")\n    }\n}",
  "out": "90",
  "steps": [
   "findValue(true) returns Some(90).",
   "match safely binds the contained value to x.",
   "The Some branch displays 90; None handles absence."
  ],
  "trap": "Do not assume an Option is always Some.",
  "qs": [
   {
    "question": "What does None mean?",
    "correct": "No value",
    "options": [
     "The number 0",
     "Always false",
     "No value"
    ],
    "why": "None is distinct from an ordinary value."
   },
   {
    "question": "How can you handle Option safely?",
    "correct": "Match both Some and None",
    "options": [
     "Cast directly to Bool",
     "Match both Some and None",
     "Divide by zero"
    ],
    "why": "Handle both variants."
   }
  ],
  "task": "Create a sensor-reading function that returns None when offline.",
  "hint": "Use a Bool parameter for the sensor status.",
  "expected": "Online: reading; offline: Not found.",
  "ref": "enum_and_pattern_match/option_type.html"
 },
 {
  "id": "5.3",
  "c": 5,
  "n": 3,
  "t": "Pattern matching & destructuring",
  "g": "Extract parts of data through patterns.",
  "terms": [
   [
    "Destructuring",
    "Splitting compound data into components."
   ],
   [
    "Exhaustive",
    "Covering every possible case."
   ],
   [
    "Wildcard",
    "The general fallback pattern _."
   ]
  ],
  "analogy": "A parcel sorter opens a specified type of parcel and extracts its contents.",
  "theory": [
   "match can inspect literals, enum variants and value shapes. Pattern binding names the data extracted from a matching variant. A wildcard covers remaining cases.",
   "Place specific patterns before general ones. Prefer explicit enum cases when you want compiler feedback about newly added variants."
  ],
  "code": "enum Result {\n    | Success(Int64)\n    | Failure(String)\n}\nmain() {\n    let h = Result.Success(42)\n    match (h) {\n        case Result.Success(v) => println(v)\n        case Result.Failure(message) => println(message)\n    }\n}",
  "out": "42",
  "steps": [
   "Success carries the Int64 value 42.",
   "The Success(v) pattern binds v to 42.",
   "Failure is not executed."
  ],
  "trap": "The Failure payload is a String, not an Int64.",
  "qs": [
   {
    "question": "What is v in Success(v)?",
    "correct": "The payload value",
    "options": [
     "A map key",
     "The payload value",
     "A class name"
    ],
    "why": "The pattern binds the contained value."
   },
   {
    "question": "What does exhaustive mean?",
    "correct": "All possible cases are handled",
    "options": [
     "All possible cases are handled",
     "The result is always successful",
     "There are no branches"
    ],
    "why": "All forms of input must be covered."
   }
  ],
  "task": "Create a Result enum containing either a successful value or an error message.",
  "hint": "Define two variants with suitable payload types.",
  "expected": "Success 100; failure Invalid input.",
  "ref": ""
 },
 {
  "id": "6.1",
  "c": 6,
  "n": 1,
  "t": "Classes, objects & constructors",
  "g": "Model a device as an object.",
  "terms": [
   [
    "Class",
    "A blueprint for a reference type."
   ],
   [
    "Object",
    "An instance of a class."
   ],
   [
    "Field",
    "An attribute stored in an object."
   ],
   [
    "Method",
    "A member function of an object."
   ],
   [
    "Constructor",
    "Initialization performed when creating an object."
   ]
  ],
  "analogy": "A class is a blueprint; each lamp built from it is an object.",
  "theory": [
   "A class combines state and behavior. init initializes attributes during construction. Methods may read fields and compute results.",
   "Encapsulation protects state using appropriate access. private restricts access from outside the class."
  ],
  "code": "class Lamp {\n    private let watt: Int64\n    init(w: Int64) {\n        watt = w\n    }\n    public func energyWh(hours: Int64): Int64 {\n        return watt * hours\n    }\n}\nmain() {\n    let lamp = Lamp(40)\n    println(lamp.energyWh(12))\n}",
  "out": "480",
  "steps": [
   "Lamp(40) calls the constructor.",
   "Field watt is set to 40.",
   "energyWh receives 12 hours.",
   "40×12=480 Wh."
  ],
  "trap": "Do not introduce a class just to group unrelated functions; use it when object state or behavior is meaningful.",
  "qs": [
   {
    "question": "What is an instance of a class called?",
    "correct": "Object",
    "options": [
     "Compiler",
     "Operator",
     "Object"
    ],
    "why": "An object is created from a class."
   },
   {
    "question": "What is a constructor for?",
    "correct": "Initializing an object",
    "options": [
     "Mandatory output",
     "Initializing an object",
     "Automatically sorting arrays"
    ],
    "why": "init establishes the initial state."
   }
  ],
  "task": "Create a Battery class with Wh capacity and a runtime method accepting watts.",
  "hint": "Validate that power is positive before dividing.",
  "expected": "120 Wh / 20 W = 6 hours.",
  "ref": "class_and_interface/class.html"
 },
 {
  "id": "6.2",
  "c": 6,
  "n": 2,
  "t": "Encapsulation & invariants",
  "g": "Protect conditions that must remain true.",
  "terms": [
   [
    "Encapsulation",
    "Bundling data and controlling access to it."
   ],
   [
    "Invariant",
    "A condition that should remain true throughout execution."
   ],
   [
    "Access modifier",
    "A keyword controlling access, such as private/public."
   ]
  ],
  "analogy": "A bank account must not be modified arbitrarily; transactions follow a controlled procedure.",
  "theory": [
   "Private fields restrict external modifications. Public methods provide the supported interface. Constructor and mutator validation protect invariants.",
   "Example: a balance must remain nonnegative, so withdraw only when the amount is positive and affordable."
  ],
  "code": "class Account {\n    private var balance: Int64 = 100\n    public func withdraw(x: Int64): Bool {\n        if (x > 0 && x <= balance) {\n            balance -= x\n            return true\n        }\n        return false\n    }\n    public func check(): Int64 {\n        return balance\n    }\n}\nmain() {\n    let r = Account()\n    println(r.withdraw(30))\n    println(r.check())\n    println(r.withdraw(90))\n}",
  "out": "true\n70\nfalse",
  "steps": [
   "Initial balance is 100.",
   "Withdrawing 30 succeeds, leaving 70.",
   "Withdrawing 90 is rejected; the balance stays unchanged."
  ],
  "trap": "Do not expose the balance field for arbitrary external assignment.",
  "qs": [
   {
    "question": "What is the balance invariant?",
    "correct": "balance >= 0",
    "options": [
     "balance must be negative",
     "balance >= 0",
     "balance is always 100"
    ],
    "why": "Valid transactions preserve nonnegative balance."
   },
   {
    "question": "What does private help do?",
    "correct": "Protect object state",
    "options": [
     "Protect object state",
     "Make integers bigger",
     "Remove the compiler"
    ],
    "why": "It limits direct outside access."
   }
  ],
  "task": "Add a deposit method that rejects zero and negative amounts.",
  "hint": "Check x>0 and update balance.",
  "expected": "Deposit 50 after the example leaves 120.",
  "ref": ""
 },
 {
  "id": "6.3",
  "c": 6,
  "n": 3,
  "t": "Inheritance, interfaces & polymorphism",
  "g": "Use behavior contracts independently of implementation.",
  "terms": [
   [
    "Interface",
    "A contract defining required methods."
   ],
   [
    "Inheritance",
    "Obtaining behavior from a base class."
   ],
   [
    "Polymorphism",
    "Using one contract with different implementations."
   ],
   [
    "Subtype",
    "A type that fulfills a supertype relationship."
   ]
  ],
  "analogy": "A switch controls different devices through the same idea of turning them on and off.",
  "theory": [
   "An interface defines behavior. A class implements it using <: . Cangjie uses open for a class intended for inheritance; override replaces an overridable inherited method.",
   "Use interfaces for shared capabilities and composition when one object merely contains another."
  ],
  "code": "interface Device {\n    func power(): Int64\n}\nclass Motor <: Device {\n    public func power(): Int64 {\n        return 250\n    }\n}\nclass Lamp <: Device {\n    public func power(): Int64 {\n        return 40\n    }\n}\nfunc display(p: Device): Unit {\n    println(p.power())\n}\nmain() {\n    display(Motor())\n    display(Lamp())\n}",
  "out": "250\n40",
  "steps": [
   "Device requires a power() method.",
   "Motor and Lamp each implement the contract.",
   "display accepts Device rather than a specific class.",
   "The matching object implementation supplies each result."
  ],
  "trap": "Do not instantiate an interface directly, or use inheritance only to share a small amount of unrelated code.",
  "qs": [
   {
    "question": "What expresses a behavior contract?",
    "correct": "Interface",
    "options": [
     "Interface",
     "String",
     "Array"
    ],
    "why": "An interface defines required methods."
   },
   {
    "question": "Why can display accept two types?",
    "correct": "Polymorphism",
    "options": [
     "Integer division",
     "Modulo",
     "Polymorphism"
    ],
    "why": "Both satisfy Device."
   }
  ],
  "task": "Add a Fan class implementing Device with power 60.",
  "hint": "Use signature power(): Int64.",
  "expected": "60.",
  "ref": "class_and_interface/interface.html"
 },
 {
  "id": "6.4",
  "c": 6,
  "n": 4,
  "t": "Structs, value semantics & composition",
  "g": "Choose lightweight value models and has-a relationships.",
  "terms": [
   [
    "Struct",
    "A value type grouping attributes."
   ],
   [
    "Value semantics",
    "Copying values rather than sharing the same object identity."
   ],
   [
    "Composition",
    "Building an object out of components."
   ],
   [
    "Has-a",
    "A relationship in which an object contains another object."
   ]
  ],
  "analogy": "A point (x,y) is a value; a house has devices.",
  "theory": [
   "A struct suits values such as coordinates and measurement data. Classes suit identity or shared state. Both may have methods.",
   "Composition stores components in fields instead of forcing an inheritance hierarchy."
  ],
  "code": "struct Point {\n    let x: Int64\n    let y: Int64\n    init(a: Int64, b: Int64) {\n        x = a\n        y = b\n    }\n    public func squaredNorm(): Int64 {\n        return x * x + y * y\n    }\n}\nmain() {\n    let p = Point(3, 4)\n    println(p.squaredNorm())\n}",
  "out": "25",
  "steps": [
   "Point contains x=3,y=4.",
   "The method computes 9+16.",
   "25 is the squared norm, not the distance."
  ],
  "trap": "Do not call 25 the Euclidean distance; the distance is √25.",
  "qs": [
   {
    "question": "Which is well suited to a struct?",
    "correct": "Coordinates as values",
    "options": [
     "Always shared object identity",
     "Only a String",
     "Coordinates as values"
    ],
    "why": "Structs support value semantics."
   },
   {
    "question": "Which approach models has-a?",
    "correct": "Composition",
    "options": [
     "Recursion without a base case",
     "Composition",
     "The % operator"
    ],
    "why": "A component is stored as part of an object."
   }
  ],
  "task": "Create a Measurement struct containing voltage and current and a power method.",
  "hint": "Use Float64 for fractional values.",
  "expected": "12.0 × 2.5 = 30.0 W.",
  "ref": ""
 },
 {
  "id": "7.1",
  "c": 7,
  "n": 1,
  "t": "Generics & type parameters",
  "g": "Write reusable components without sacrificing type safety.",
  "terms": [
   [
    "Generic",
    "Code parameterized by type."
   ],
   [
    "Type parameter",
    "A placeholder for a type, such as T."
   ],
   [
    "Constraint",
    "A required capability of a type parameter."
   ],
   [
    "Type safety",
    "Checking compatibility of values and operations with their types."
   ]
  ],
  "analogy": "A reusable box template can be made for a chosen size while keeping the same design.",
  "theory": [
   "Generics allow a function to handle multiple types without duplicating its definition. T is inferred from arguments or supplied explicitly.",
   "If an operation requires a particular capability, use a constraint. Do not assume an arbitrary T is numeric or supports addition."
  ],
  "code": "func identity<T>(x: T): T {\n    return x\n}\nmain() {\n    println(identity<Int64>(7))\n    println(identity<String>(\"UPI\"))\n}",
  "out": "7\nUPI",
  "steps": [
   "T is Int64 in the first call.",
   "Return the argument 7.",
   "T is String in the second call.",
   "One implementation preserves the return type."
  ],
  "trap": "x + y is not automatically available for every T.",
  "qs": [
   {
    "question": "What is T?",
    "correct": "A type parameter",
    "options": [
     "A printing keyword",
     "A type parameter",
     "A mandatory integer value"
    ],
    "why": "T stands for an unspecified type."
   },
   {
    "question": "What is a benefit of generics?",
    "correct": "Reuse with type safety",
    "options": [
     "Reuse with type safety",
     "Removing types",
     "Always faster execution"
    ],
    "why": "One implementation can work with different types."
   }
  ],
  "task": "Write first<T>(a:T,b:T):T returning a.",
  "hint": "No special operation on T is necessary.",
  "expected": "first<Int64>(4,9) → 4.",
  "ref": "generic/generic_constraint.html"
 },
 {
  "id": "7.2",
  "c": 7,
  "n": 2,
  "t": "Lambdas & higher-order functions",
  "g": "Use functions as values.",
  "terms": [
   [
    "Lambda",
    "A compact anonymous function."
   ],
   [
    "Higher-order function",
    "A function receiving or returning another function."
   ],
   [
    "Closure",
    "A function that may capture variables from an enclosing scope."
   ],
   [
    "Callback",
    "A function passed to be called later."
   ]
  ],
  "analogy": "A general recipe accepts a strategy for processing an ingredient.",
  "theory": [
   "The function type (Int64) -> Int64 accepts an Int64 and returns an Int64. A lambda uses { parameter => expression }.",
   "A higher-order function lets us swap computation strategies. Avoid hidden side effects in closures."
  ],
  "code": "func apply(x: Int64, f: (Int64) -> Int64): Int64 {\n    return f(x)\n}\nmain() {\n    let doubleIt = { x: Int64 => x * 2 }\n    println(apply(7, doubleIt))\n}",
  "out": "14",
  "steps": [
   "doubleIt is a function value.",
   "apply receives a number and a function.",
   "f(7) yields 14.",
   "The result is printed."
  ],
  "trap": "Use Cangjie lambda syntax instead of JavaScript syntax.",
  "qs": [
   {
    "question": "What does a higher-order function accept or return?",
    "correct": "A function",
    "options": [
     "A function",
     "Only Float64",
     "Only an enum"
    ],
    "why": "Functions are values."
   },
   {
    "question": "What is doubleIt(7)?",
    "correct": "14",
    "options": [
     "49",
     "7",
     "14"
    ],
    "why": "The lambda doubles x."
   }
  ],
  "task": "Replace the strategy with squaring, then run apply on 7.",
  "hint": "The lambda returns x*x.",
  "expected": "49.",
  "ref": "function/lambda.html"
 },
 {
  "id": "7.3",
  "c": 7,
  "n": 3,
  "t": "Map, filter, reduce & pipelines",
  "g": "Transform, select and aggregate collections.",
  "terms": [
   [
    "Map",
    "Transforming every element."
   ],
   [
    "Filter",
    "Selecting elements that satisfy a condition."
   ],
   [
    "Reduce",
    "Combining elements into a single result."
   ],
   [
    "Pipeline",
    "A sequence of processing operations."
   ]
  ],
  "analogy": "A factory selects acceptable goods, processes them, and counts the total.",
  "theory": [
   "Learn map/filter/reduce through loops before using collection APIs. Map creates transformed values, filter selects a subset, and reduce accumulates a result.",
   "The example selects evens, squares them, then sums them. The fused loop avoids intermediate arrays."
  ],
  "code": "main() {\n    let numbers = [1, 2, 3, 4, 5]\n    var total = 0\n    for (x in numbers) {\n        if (x % 2 == 0) {\n            total += x * x\n        }\n    }\n    println(total)\n}",
  "out": "20",
  "steps": [
   "Filter accepts 2 and 4.",
   "Map produces 4 and 16.",
   "Reduce sums 4+16=20."
  ],
  "trap": "The map transformation is different from the HashMap data structure.",
  "qs": [
   {
    "question": "What does filter do?",
    "correct": "Select elements",
    "options": [
     "Always sort",
     "Compile source code",
     "Select elements"
    ],
    "why": "A predicate selects elements."
   },
   {
    "question": "Which is a reduce operation?",
    "correct": "Summing results",
    "options": [
     "Defining a class",
     "Summing results",
     "Always duplicating data"
    ],
    "why": "Reduce aggregates values."
   }
  ],
  "task": "Sum squares of odd numbers from 1..5.",
  "hint": "Use x%2 != 0.",
  "expected": "35.",
  "ref": ""
 },
 {
  "id": "7.4",
  "c": 7,
  "n": 4,
  "t": "Exceptions & error handling",
  "g": "Separate normal execution from error paths.",
  "terms": [
   [
    "Exception",
    "An object indicating a failure during execution."
   ],
   [
    "try",
    "A block that may throw an exception."
   ],
   [
    "catch",
    "Handles a matching exception."
   ],
   [
    "finally",
    "A cleanup block when required."
   ],
   [
    "Validation",
    "Checking preconditions."
   ]
  ],
  "analogy": "An electrical protection circuit activates a safe path when a fault occurs.",
  "theory": [
   "Validate predictable errors such as a zero divisor. Use try/catch when operations like parsing may throw exceptions. Do not silently swallow every failure.",
   "Handle invalid input explicitly. Distinguish compiler errors from exceptions that occur during runtime."
  ],
  "code": "import std.convert.*\nmain() {\n    try {\n        let x = Int64.parse(\"abc\")\n        println(x)\n    } catch (e: Exception) {\n        println(\"Input is not an integer\")\n    }\n}",
  "out": "Input is not an integer",
  "steps": [
   "try attempts to parse abc.",
   "Parsing fails because abc is not a valid decimal integer.",
   "catch handles the exception and prints a message."
  ],
  "trap": "In production, do not catch every exception without logging or appropriately handling the cause.",
  "qs": [
   {
    "question": "What does try/catch handle?",
    "correct": "Thrown runtime failures",
    "options": [
     "Every logic error",
     "Thrown runtime failures",
     "Every syntax error"
    ],
    "why": "Compilation errors must be fixed before execution."
   },
   {
    "question": "What should you do with a zero divisor?",
    "correct": "Validate before division",
    "options": [
     "Validate before division",
     "Always ignore it",
     "Convert it to Rune"
    ],
    "why": "The precondition can be checked early."
   }
  ],
  "task": "Parse \"42\" and \"x\" separately; display an appropriate result.",
  "hint": "Use a parsing function with try/catch.",
  "expected": "42; Input is not an integer.",
  "ref": ""
 },
 {
  "id": "7.5",
  "c": 7,
  "n": 5,
  "t": "Input/output, files & resources",
  "g": "Understand data streams and competition input formats.",
  "terms": [
   [
    "Standard input",
    "The program's input stream."
   ],
   [
    "Standard output",
    "The program's output stream."
   ],
   [
    "Stream",
    "A sequential flow of data."
   ],
   [
    "Resource",
    "A limited resource such as an open file."
   ],
   [
    "Token",
    "A unit of input parsed according to a delimiter."
   ]
  ],
  "analogy": "A pipeline receives input, processes it, and produces output.",
  "theory": [
   "Read the exact input format specified by a competition problem and print exactly the required result. Avoid extra labels and prompts.",
   "File APIs are available in the standard library; consult std.fs and std.io for the installed SDK and release resources after use. This example models a text input token before actual stdin parsing."
  ],
  "code": "import std.convert.*\nmain() {\n    let token = \"125\"\n    let n = Int64.parse(token)\n    println(n * 2)\n}",
  "out": "250",
  "steps": [
   "A token is supplied as String.",
   "parse converts it to Int64.",
   "Compute the requested result.",
   "Print only the answer for judging."
  ],
  "trap": "This example does not read stdin; adapt it using the judge's supported input mechanism.",
  "qs": [
   {
    "question": "Online judge output should be?",
    "correct": "Exactly the specified format",
    "options": [
     "Exactly the specified format",
     "Always labeled Name",
     "Decorated with emojis"
    ],
    "why": "Machine judging compares the required output."
   },
   {
    "question": "After using a file?",
    "correct": "Release or close the resource as required",
    "options": [
     "Always ignore it",
     "Convert the file to Bool",
     "Release or close the resource as required"
    ],
    "why": "Resources should be cleaned up."
   }
  ],
  "task": "Simulate two input tokens and print their sum on one line.",
  "hint": "Parse both tokens and avoid a label.",
  "expected": "For 12 and 20: 32.",
  "ref": ""
 },
 {
  "id": "7.6",
  "c": 7,
  "n": 6,
  "t": "Concurrency, threads & race conditions",
  "g": "Understand overlapping tasks and the risks of shared state.",
  "terms": [
   [
    "Concurrency",
    "Managing multiple tasks that may overlap in time."
   ],
   [
    "Parallelism",
    "Execution physically at the same time."
   ],
   [
    "Thread",
    "A unit of execution."
   ],
   [
    "Race condition",
    "A result dependent on the ordering of unsynchronized shared accesses."
   ],
   [
    "Synchronization",
    "Coordinating access and execution ordering."
   ]
  ],
  "analogy": "Two technicians process separate readings; if both edit a shared record without coordination, the result may be wrong.",
  "theory": [
   "Cangjie provides spawn to schedule tasks and a Future for the result. Use get to wait for the result. Avoid shared mutable state unless properly synchronized.",
   "Concurrency and parallelism differ. Competitions usually focus on single-threaded algorithms because judge rules may restrict threads."
  ],
  "code": "main() {\n    let f = spawn {\n        6 * 7\n    }\n    println(f.get())\n}",
  "out": "42",
  "steps": [
   "spawn starts a task that computes 42.",
   "f stores the future result.",
   "get waits until the result is ready.",
   "println displays 42."
  ],
  "trap": "The output order of independent tasks is not guaranteed. Do not assume a spawned task completes immediately.",
  "qs": [
   {
    "question": "When can a race condition occur?",
    "correct": "Uncoordinated shared access",
    "options": [
     "All immutable data always",
     "A simple single-thread loop",
     "Uncoordinated shared access"
    ],
    "why": "Execution ordering can change the result."
   },
   {
    "question": "What is Future.get() for?",
    "correct": "Retrieving the result and waiting if necessary",
    "options": [
     "Changing the compiler",
     "Retrieving the result and waiting if necessary",
     "Removing a type"
    ],
    "why": "A future represents a result that may not be ready."
   }
  ],
  "task": "Create two tasks that calculate simple products, retrieve both results and add them.",
  "hint": "Avoid mutating shared var state in spawn.",
  "expected": "6*7 + 4*5 = 62.",
  "ref": "concurrency/create_thread.html"
 },
 {
  "id": "7.7",
  "c": 7,
  "n": 7,
  "t": "Testing, debugging, packages & interop",
  "g": "Design tests and understand advanced integration.",
  "terms": [
   [
    "Unit test",
    "Testing a small unit in isolation."
   ],
   [
    "Regression test",
    "A test to prevent an old defect from returning."
   ],
   [
    "Breakpoint",
    "A debugger stopping point."
   ],
   [
    "Package",
    "A grouping of declarations and code."
   ],
   [
    "FFI",
    "A foreign function interface: calling code across language boundaries."
   ]
  ],
  "analogy": "Before a device ships, test normal loads, extreme loads and invalid inputs.",
  "theory": [
   "Design tests for typical inputs, boundaries, invalid values and large sizes. Compare actual results with expected results. Minimize a failing case, trace variables, fix the cause and test again.",
   "cjpm manages and builds projects; move reusable code into packages according to the documentation. C interop uses ABI/FFI and requires care about types, lifetimes and memory ownership; practice after mastering the toolchain."
  ],
  "code": "func max(a: Int64, b: Int64): Int64 {\n    if (a > b) {\n        return a\n    }\n    return b\n}\nmain() {\n    println(max(4, 8) == 8)\n    println(max(-2, -9) == -2)\n    println(max(5, 5) == 5)\n}",
  "out": "true\ntrue\ntrue",
  "steps": [
   "Normal case: 4,8.",
   "Negative values: −2,−9.",
   "Equal boundary: 5,5.",
   "Compare each result to its expected value, producing Bool."
  ],
  "trap": "Three test cases do not prove the absence of bugs; test the relevant domain and boundaries.",
  "qs": [
   {
    "question": "What does a regression test help prevent?",
    "correct": "An old bug returning",
    "options": [
     "Every future bug",
     "An old bug returning",
     "The need for a compiler"
    ],
    "why": "It rechecks corrected behavior."
   },
   {
    "question": "What must FFI consider?",
    "correct": "Types, ABI and lifetimes",
    "options": [
     "Types, ABI and lifetimes",
     "Only terminal color",
     "No contract"
    ],
    "why": "Cross-language calls need compatible representation."
   }
  ],
  "task": "Implement abs and test zero, positive and negative inputs; consider Int64.min.",
  "hint": "Negating the smallest Int64 may overflow: define the domain.",
  "expected": "0, 7, 7 for 0,7,−7.",
  "ref": ""
 },
 {
  "id": "8.1",
  "c": 8,
  "n": 1,
  "t": "Big O & problem-reading strategy",
  "g": "Choose an algorithm using input limits.",
  "terms": [
   [
    "Time complexity",
    "The growth of runtime operations relative to input size."
   ],
   [
    "Space complexity",
    "The growth of memory use relative to input size."
   ],
   [
    "Big O",
    "An asymptotic upper bound on growth."
   ],
   [
    "Constraint",
    "A limit specified by a problem."
   ]
  ],
  "analogy": "Searching a bookshelf one book at a time differs from halving an ordered bookshelf.",
  "theory": [
   "Read the input, output, constraints, examples and boundary cases. O(1), O(log n), O(n), O(n log n), O(n²) grow at different rates.",
   "If n=100000, a full n² nested loop performs roughly ten billion iterations. Look for a more efficient algorithm. Big O is not an exact time in seconds."
  ],
  "code": "main() {\n    let n = 4\n    var operations = 0\n    for (i in 0..n) {\n        for (j in 0..n) {\n            operations += 1\n        }\n    }\n    println(operations)\n}",
  "out": "16",
  "steps": [
   "The outer loop executes four times.",
   "The inner loop executes four times per outer iteration.",
   "Total 4×4=16, or n²."
  ],
  "trap": "Nested loops with different bounds do not always mean O(n²); determine the total iteration count.",
  "qs": [
   {
    "question": "Two complete nested loops of size n cost?",
    "correct": "O(n²)",
    "options": [
     "O(n²)",
     "O(n)",
     "O(log n)"
    ],
    "why": "n times n operations."
   },
   {
    "question": "For n=100000, which is usually more feasible?",
    "correct": "O(n log n)",
    "options": [
     "O(n²)",
     "O(2^n)",
     "O(n log n)"
    ],
    "why": "n log n grows much more slowly."
   }
  ],
  "task": "Compare O(n) and O(n²) counts for n=10,100,1000.",
  "hint": "Calculate n and n*n.",
  "expected": "10/100; 100/10000; 1000/1000000.",
  "ref": ""
 },
 {
  "id": "8.2",
  "c": 8,
  "n": 2,
  "t": "Linear search & binary search",
  "g": "Find values efficiently in sorted arrays.",
  "terms": [
   [
    "Linear search",
    "Searching each element in sequence."
   ],
   [
    "Binary search",
    "Halving a sorted search space at each step."
   ],
   [
    "Invariant",
    "A condition maintained across iterations."
   ]
  ],
  "analogy": "Find a dictionary word by opening in the middle and choosing the appropriate half.",
  "theory": [
   "Binary search requires sorted data or a monotonic predicate. Use the interval [lo,hi) with exclusive hi. mid = lo+(hi-lo)/2 avoids overflow from adding two large indices.",
   "For lower bound, if a[mid] < target, move lo; otherwise move hi. When the boundaries converge, verify that the target exists."
  ],
  "code": "main() {\n    let a = [2, 5, 8, 12, 17]\n    let target = 12\n    var lo = 0\n    var hi = a.size\n    while (lo < hi) {\n        let mid = lo + (hi - lo) / 2\n        if (a[mid] < target) {\n            lo = mid + 1\n        } else {\n            hi = mid\n        }\n    }\n    if (lo < a.size && a[lo] == target) {\n        println(lo)\n    } else {\n        println(-1)\n    }\n}",
  "out": "3",
  "steps": [
   "[0,5): mid=2, value 8; lo=3.",
   "[3,5): mid=4, value 17; hi=4.",
   "[3,4): mid=3, value 12; hi=3.",
   "lo=hi=3; verification succeeds."
  ],
  "trap": "Do not binary-search unsorted arrays. Use short-circuiting to avoid a[lo] if lo==size.",
  "qs": [
   {
    "question": "What is required for binary search?",
    "correct": "Sorted data or a monotonic predicate",
    "options": [
     "Unsorted data",
     "Float64 values only",
     "Sorted data or a monotonic predicate"
    ],
    "why": "Halving depends on ordered information."
   },
   {
    "question": "What is binary search complexity?",
    "correct": "O(log n)",
    "options": [
     "O(2^n)",
     "O(log n)",
     "O(n²)"
    ],
    "why": "The space shrinks by half."
   }
  ],
  "task": "Search for 10 and 2 in the example array.",
  "hint": "Check lo<size and equality.",
  "expected": "10 → -1; 2 → 0.",
  "ref": ""
 },
 {
  "id": "8.3",
  "c": 8,
  "n": 3,
  "t": "Sorting & comparators",
  "g": "Sort values and analyze operation cost.",
  "terms": [
   [
    "Sorting",
    "Arranging data in an order."
   ],
   [
    "Swap",
    "Exchanging two elements."
   ],
   [
    "Stable sort",
    "A sort preserving the relative order of equal keys."
   ],
   [
    "Comparator",
    "A comparison rule determining order."
   ]
  ],
  "analogy": "Sort a hand of cards by inserting each new card into its correct position.",
  "theory": [
   "Insertion sort builds a sorted prefix. Shift larger values, then insert the key. Worst-case O(n²), O(n) for already sorted data.",
   "For large inputs, use an efficient O(n log n) algorithm or the SDK's appropriate sorting API. Choose a comparator that matches the specification."
  ],
  "code": "main() {\n    let a = [5, 2, 4, 1]\n    for (i in 1..a.size) {\n        let key = a[i]\n        var j = i\n        while (j > 0 && a[j - 1] > key) {\n            a[j] = a[j - 1]\n            j -= 1\n        }\n        a[j] = key\n    }\n    for (x in a) {\n        println(x)\n    }\n}",
  "out": "1\n2\n4\n5",
  "steps": [
   "i=1: insert 2 → [2,5,4,1].",
   "i=2: insert 4 → [2,4,5,1].",
   "i=3: shift 5,4,2 → [1,2,4,5]."
  ],
  "trap": "Do not read a[j−1] when j=0. Check j>0 first.",
  "qs": [
   {
    "question": "What is insertion sort's worst-case complexity?",
    "correct": "O(n²)",
    "options": [
     "O(log n)",
     "O(n²)",
     "O(1)"
    ],
    "why": "Each insertion may shift many elements."
   },
   {
    "question": "What does a stable sort preserve?",
    "correct": "Relative order of equal keys",
    "options": [
     "Relative order of equal keys",
     "No swaps at all",
     "Always O(n)"
    ],
    "why": "Equal-key items retain their relative order."
   }
  ],
  "task": "Change sorting to descending order and test duplicate values.",
  "hint": "Change > to <.",
  "expected": "5,4,2,1.",
  "ref": ""
 },
 {
  "id": "8.4",
  "c": 8,
  "n": 4,
  "t": "Prefix sums & difference arrays",
  "g": "Answer interval queries and process range updates.",
  "terms": [
   [
    "Prefix sum",
    "The cumulative sum of elements before an index."
   ],
   [
    "Range query",
    "A query over a specific interval."
   ],
   [
    "Difference array",
    "An array of changes at interval boundaries."
   ],
   [
    "Inclusive",
    "Including an end boundary."
   ]
  ],
  "analogy": "Consumption between two meter readings equals the difference of their cumulative readings.",
  "theory": [
   "Set P[0]=0 and P[i+1]=P[i]+a[i]. For inclusive [l,r], sum = P[r+1]−P[l]. Preprocessing O(n), query O(1).",
   "A difference array applies +v on [l,r] using D[l]+=v and D[r+1]−=v; allocate n+1 slots. Reconstruct with a prefix sum. Many updates cost O(q+n)."
  ],
  "code": "main() {\n    let a = [2, 4, 1, 7]\n    let p: Array<Int64> = [0,0,0,0,0]\n    for (i in 0..a.size) {\n        p[i+1] = p[i] + a[i]\n    }\n    let l = 1\n    let r = 3\n    println(p[r+1] - p[l])\n}",
  "out": "12",
  "steps": [
   "P[0]=0.",
   "P becomes [0,2,6,7,14].",
   "Query index 1..3: 14−2=12.",
   "No need to traverse the three elements again."
  ],
  "trap": "Use r+1 for inclusive queries; choose a sufficiently wide total type.",
  "qs": [
   {
    "question": "What is P[0]?",
    "correct": "0",
    "options": [
     "0",
     "Always a[0]",
     "−1"
    ],
    "why": "The empty prefix sums to zero."
   },
   {
    "question": "How do you query inclusive [l,r]?",
    "correct": "P[r+1]−P[l]",
    "options": [
     "P[r]−P[l]",
     "P[r+1]+P[l]",
     "P[r+1]−P[l]"
    ],
    "why": "Subtract the prefix before l."
   }
  ],
  "task": "Start with five zeroes. Add 3 to [1,3], then 2 to [2,4]. Reconstruct the array.",
  "hint": "Use a difference array of size 6 and a running prefix sum.",
  "expected": "[0,3,5,5,2].",
  "ref": ""
 },
 {
  "id": "8.5",
  "c": 8,
  "n": 5,
  "t": "Two pointers & sliding windows",
  "g": "Avoid quadratic loops in interval problems.",
  "terms": [
   [
    "Two pointers",
    "Two indices moving in a coordinated manner."
   ],
   [
    "Sliding window",
    "An interval updated as it moves across data."
   ],
   [
    "Fixed window",
    "An interval of constant length."
   ]
  ],
  "analogy": "A window highlights three numbers; as it shifts, remove the left number and add the right number.",
  "theory": [
   "For a fixed window of length k, compute the first sum, then add the incoming value and subtract the outgoing value. O(n) time and O(1) extra space.",
   "Variable-size windows often require a monotonic condition, for example adding nonnegative values cannot decrease the sum. Do not blindly apply this approach to negative values."
  ],
  "code": "main() {\n    let a = [2, 1, 5, 1, 3]\n    let k = 3\n    var sum = 0\n    for (i in 0..k) {\n        sum += a[i]\n    }\n    var best = sum\n    for (i in k..a.size) {\n        sum += a[i] - a[i-k]\n        if (sum > best) {\n            best = sum\n        }\n    }\n    println(best)\n}",
  "out": "9",
  "steps": [
   "First window [2,1,5] → 8.",
   "Shift: −2+1 → 7.",
   "Shift: −1+3 → 9.",
   "Maximum is 9."
  ],
  "trap": "Ensure 1<=k<=size. Do not initialize best=0 when all sums may be negative.",
  "qs": [
   {
    "question": "How do you shift a fixed-length window?",
    "correct": "Add right, subtract left",
    "options": [
     "Always recompute the entire sum",
     "Sum the entire array",
     "Add right, subtract left"
    ],
    "why": "Reuse the previous sum."
   },
   {
    "question": "What is the time complexity?",
    "correct": "O(n)",
    "options": [
     "O(2^n)",
     "O(n)",
     "O(n*k) necessarily"
    ],
    "why": "Each shift costs O(1)."
   }
  ],
  "task": "Find the maximum window sum for k=2 in the sample array.",
  "hint": "Initialize the sum with the first two elements.",
  "expected": "6.",
  "ref": ""
 },
 {
  "id": "8.6",
  "c": 8,
  "n": 6,
  "t": "Greedy algorithms & sweep line",
  "g": "Understand local decisions and ordered event processing.",
  "terms": [
   [
    "Greedy",
    "Choosing a locally optimal action, with proof needed for global optimality."
   ],
   [
    "Event",
    "A point at which the state changes."
   ],
   [
    "Sweep line",
    "Processing events in sorted order."
   ],
   [
    "Tie-break",
    "A rule ordering events whose positions are equal."
   ]
  ],
  "analogy": "Sweep along a timeline: count arrivals and departures at successive points.",
  "theory": [
   "Interval scheduling maximizes the number of non-overlapping activities by choosing the earliest finishing interval; justify using an exchange argument. Greedy is not universally optimal.",
   "For sweep line, represent intervals as +1/-1 events, sort by time, and accumulate active items. For half-open [l,r), process departures before arrivals at equal times."
  ],
  "code": "main() {\n    // Events are already sorted by time\n    let changes = [1, 1, -1, 1, -1, -1]\n    var active = 0\n    var max = 0\n    for (d in changes) {\n        active += d\n        if (active > max) {\n            max = active\n        }\n    }\n    println(max)\n}",
  "out": "2",
  "steps": [
   "Arrival → active 1; arrival → 2.",
   "Departure → 1; arrival → 2.",
   "Departure → 1; departure → 0.",
   "Peak active is 2."
  ],
  "trap": "If events are unsorted, sorting costs O(n log n). Define interval endpoints and tie-breaking precisely.",
  "qs": [
   {
    "question": "Is greedy always correct?",
    "correct": "No, it requires proof",
    "options": [
     "Yes for integers",
     "No, it requires proof",
     "Yes for every problem"
    ],
    "why": "A local optimum is not always global."
   },
   {
    "question": "For [l,r), what event order applies at a tie?",
    "correct": "Departures before arrivals",
    "options": [
     "Departures before arrivals",
     "Always arrivals first",
     "Ignore all events"
    ],
    "why": "The right endpoint is excluded."
   }
  ],
  "task": "Intervals [1,4), [2,5), [4,6): find the maximum active count.",
  "hint": "Sort events; process departure at 4 before arrival at 4.",
  "expected": "2.",
  "ref": ""
 },
 {
  "id": "8.7",
  "c": 8,
  "n": 7,
  "t": "Backtracking & dynamic programming",
  "g": "Choose between exploring possibilities and storing subproblems.",
  "terms": [
   [
    "Backtracking",
    "Exploring choices, then undoing a choice."
   ],
   [
    "State",
    "Information that identifies a subproblem."
   ],
   [
    "Transition",
    "A rule linking one state with another."
   ],
   [
    "Memoization",
    "Caching results of recursive subproblems."
   ],
   [
    "Tabulation",
    "Filling a table of states bottom-up."
   ]
  ],
  "analogy": "In a maze, explore a path then backtrack if blocked. DP records results of solved subproblems.",
  "theory": [
   "Backtracking suits small search spaces and pruning, but may be exponential. DP suits overlapping subproblems and appropriate optimal substructure.",
   "Example: climb stairs with 1 or 2 steps. dp[i]=dp[i−1]+dp[i−2], with dp[0]=1 and dp[1]=1. Fill the table bottom-up."
  ],
  "code": "main() {\n    let dp: Array<Int64> = [1,1,0,0,0,0]\n    for (i in 2..dp.size) {\n        dp[i] = dp[i-1] + dp[i-2]\n    }\n    println(dp[5])\n}",
  "out": "8",
  "steps": [
   "dp[0]=1, dp[1]=1.",
   "dp[2]=2; dp[3]=3.",
   "dp[4]=5; dp[5]=8."
  ],
  "trap": "DP requires a complete state, base case, dependency order, and overflow checks; an array alone is not DP.",
  "qs": [
   {
    "question": "Why is dp[0]=1?",
    "correct": "There is one empty way to take no steps",
    "options": [
     "There is one empty way to take no steps",
     "There are no ways",
     "The index is 1"
    ],
    "why": "An empty path is the base case."
   },
   {
    "question": "What does memoization store?",
    "correct": "Subproblem results",
    "options": [
     "All source code",
     "Only Runes",
     "Subproblem results"
    ],
    "why": "It prevents recomputation of the same subproblem."
   }
  ],
  "task": "Count the ways to reach stair 6 using steps of size 1 or 2.",
  "hint": "Extend the table to dp[6].",
  "expected": "13.",
  "ref": ""
 },
 {
  "id": "8.8",
  "c": 8,
  "n": 8,
  "t": "Graphs, BFS & DFS",
  "g": "Traverse relationships between vertices and edges.",
  "terms": [
   [
    "Graph",
    "A set of vertices and edges."
   ],
   [
    "Vertex",
    "An entity in a graph."
   ],
   [
    "Edge",
    "A connection between vertices."
   ],
   [
    "Adjacency list",
    "A list of neighbors for every vertex."
   ],
   [
    "BFS",
    "Breadth-first traversal by levels using a queue."
   ],
   [
    "DFS",
    "Depth-first traversal using a stack or recursion."
   ]
  ],
  "analogy": "A road map is a graph: cities are vertices and roads are edges.",
  "theory": [
   "BFS finds minimum edge-count distances in an unweighted graph. Mark visited at enqueue, not dequeue, to avoid duplicate queue entries. DFS is useful for components, cycles and topological order in a DAG.",
   "The example graph is 0→1,2; 1→3; 2→3. Traversing an adjacency list generally takes O(V+E)."
  ],
  "code": "main() {\n    let adj: Array<Array<Int64>> = [[1,2],[3],[3],[]]\n    let seen = [false,false,false,false]\n    let q = [0,0,0,0]\n    var head = 0\n    var tail = 1\n    seen[0] = true\n    while (head < tail) {\n        let u = q[head]\n        head += 1\n        println(u)\n        for (v in adj[u]) {\n            if (!seen[v]) {\n                seen[v] = true\n                q[tail] = v\n                tail += 1\n            }\n        }\n    }\n}",
  "out": "0\n1\n2\n3",
  "steps": [
   "The initial queue contains 0.",
   "Process 0: enqueue 1,2.",
   "Process 1: enqueue 3.",
   "Process 2: skip 3 because it is visited.",
   "Process 3; finish."
  ],
  "trap": "The example graph is directed. For an undirected graph, add both directions.",
  "qs": [
   {
    "question": "What data structure does BFS use?",
    "correct": "Queue",
    "options": [
     "Stack only",
     "Unordered hash",
     "Queue"
    ],
    "why": "FIFO processes levels."
   },
   {
    "question": "When should a vertex be marked visited?",
    "correct": "At enqueue",
    "options": [
     "Never",
     "At enqueue",
     "Only when the queue is empty"
    ],
    "why": "This prevents duplicate entries."
   }
  ],
  "task": "Add a distance array; set dist[v]=dist[u]+1 when enqueuing.",
  "hint": "Initialize dist[0]=0.",
  "expected": "[0,1,1,2].",
  "ref": ""
 },
 {
  "id": "8.9",
  "c": 8,
  "n": 9,
  "t": "Shortest paths & Dijkstra",
  "g": "Choose BFS or Dijkstra based on weights.",
  "terms": [
   [
    "Weighted graph",
    "A graph whose edges have weights."
   ],
   [
    "Relaxation",
    "Updating a distance when a shorter path is found."
   ],
   [
    "Priority queue",
    "A queue ordered by priority."
   ],
   [
    "Infinity",
    "A sentinel representing unknown or unreachable distance."
   ]
  ],
  "analogy": "Roads may have different travel times; the route with fewest roads may not be fastest.",
  "theory": [
   "Dijkstra chooses the unfinished vertex with smallest tentative distance, then relaxes its edges. It requires nonnegative weights. The matrix implementation is O(V²) and works for small graphs; a heap is more efficient for sparse graphs.",
   "For negative edge weights, consider other methods such as Bellman–Ford under their conditions."
  ],
  "code": "main() {\n    let inf = 1000000000\n    let w = [[0,4,1],[inf,0,inf],[inf,2,0]]\n    let d = [0,inf,inf]\n    let done = [false,false,false]\n    for (i in 0..3) {\n        var u = -1\n        for (v in 0..3) {\n            if (!done[v] && (u == -1 || d[v] < d[u])) {\n                u = v\n            }\n        }\n        if (u == -1 || d[u] == inf) { break }\n        done[u] = true\n        for (v in 0..3) {\n            if (w[u][v] != inf && d[u]+w[u][v] < d[v]) {\n                d[v] = d[u]+w[u][v]\n            }\n        }\n    }\n    println(d[1])\n}",
  "out": "3",
  "steps": [
   "Initially d=[0,inf,inf].",
   "Choose 0: d=[0,4,1].",
   "Choose 2: path 0→2→1 costs 3, update d[1].",
   "Choose 1; finish."
  ],
  "trap": "The infinity sentinel must exceed possible valid distances. Prevent overflow and negative weights.",
  "qs": [
   {
    "question": "What weights are valid for standard Dijkstra?",
    "correct": "Nonnegative",
    "options": [
     "Rune only",
     "Nonnegative",
     "Arbitrary negative"
    ],
    "why": "Negative weights may break finalization."
   },
   {
    "question": "When should relaxation update the distance?",
    "correct": "When the new distance is smaller",
    "options": [
     "When the new distance is smaller",
     "When it is larger",
     "Always"
    ],
    "why": "Update only on improvement."
   }
  ],
  "task": "Change the 0→1 edge weight to 2 and predict the distance.",
  "hint": "Compare direct path 2 with 1+2.",
  "expected": "2.",
  "ref": ""
 },
 {
  "id": "8.10",
  "c": 8,
  "n": 10,
  "t": "Euler trails & graph degrees",
  "g": "Determine whether every edge can be traversed exactly once.",
  "terms": [
   [
    "Degree",
    "The number of incident edges at a vertex."
   ],
   [
    "Euler trail",
    "A walk using every edge exactly once."
   ],
   [
    "Euler circuit",
    "An Euler trail that ends at its starting vertex."
   ],
   [
    "Connectivity",
    "Whether relevant vertices belong to one connected component."
   ]
  ],
  "analogy": "Draw every road exactly once without lifting your pen.",
  "theory": [
   "For an undirected graph, all vertices of positive degree must belong to one connected component. An Euler circuit exists if all degrees are even; an open Euler trail exists if exactly two degrees are odd. More than two odd degrees makes either impossible.",
   "Hierholzer's algorithm constructs a trail by consuming edges and adding vertices when stuck. This example checks degrees; connectivity must be verified separately."
  ],
  "code": "main() {\n    // Edges: 0-1, 1-2, 2-0, 2-3\n    let degree = [2,2,3,1]\n    var odd = 0\n    for (d in degree) {\n        if (d % 2 != 0) {\n            odd += 1\n        }\n    }\n    println(odd)\n    println(odd == 0 || odd == 2)\n}",
  "out": "2\ntrue",
  "steps": [
   "Vertices 0,1 have even degrees; 2,3 have odd degrees.",
   "odd=2.",
   "Given the connected sample graph, an open Euler trail exists.",
   "Start and finish at the odd-degree vertices."
  ],
  "trap": "Degree conditions alone are insufficient for disconnected graphs. Euler trails concern edges, not Hamiltonian vertex visits.",
  "qs": [
   {
    "question": "What must an Euler trail visit exactly once?",
    "correct": "Every edge",
    "options": [
     "Every edge",
     "Every vertex necessarily",
     "Only minimum-weight edges"
    ],
    "why": "Euler concerns edges."
   },
   {
    "question": "What is required for an open undirected Euler trail?",
    "correct": "Connected positive-degree vertices and exactly two odd degrees",
    "options": [
     "Four odd degrees",
     "Disconnected vertices",
     "Connected positive-degree vertices and exactly two odd degrees"
    ],
    "why": "Connectivity and parity are both required."
   }
  ],
  "task": "Add edge 3−0; calculate the number of odd-degree vertices.",
  "hint": "Increase the degrees of 3 and 0 by one.",
  "expected": "Degrees [3,2,3,2], odd 2.",
  "ref": ""
 },
 {
  "id": "8.11",
  "c": 8,
  "n": 11,
  "t": "Regional simulation: problem solving",
  "g": "Combine logic, debugging and constraints.",
  "terms": [
   [
    "Edge case",
    "An input at the boundary of the allowed domain."
   ],
   [
    "Dry run",
    "Manually tracing the execution of code."
   ],
   [
    "Overflow",
    "A result exceeding the range of its type."
   ],
   [
    "Test harness",
    "A framework for running test cases."
   ],
   [
    "Acceptance",
    "Meeting the judge's output and resource requirements."
   ]
  ],
  "analogy": "An engineer checks the schematic, tests the circuit, then submits the result.",
  "theory": [
   "Workflow: understand the specification, build a small example, choose a data structure, justify the algorithm, dry-run, implement, test and optimize. Problem: maximum sum of a nonempty contiguous subarray. Use Kadane's O(n) algorithm.",
   "current is the best sum ending at the current position. Choose to start a new subarray or extend the previous one. best is the greatest result seen globally."
  ],
  "code": "main() {\n    let a = [-2,3,-1,4,-5]\n    var cur = a[0]\n    var best = a[0]\n    for (i in 1..a.size) {\n        if (cur + a[i] > a[i]) {\n            cur += a[i]\n        } else {\n            cur = a[i]\n        }\n        if (cur > best) {\n            best = cur\n        }\n    }\n    println(best)\n}",
  "out": "6",
  "steps": [
   "cur/best start at −2.",
   "i=1: cur=3, best=3.",
   "i=2: cur=2, best=3.",
   "i=3: cur=6, best=6.",
   "i=4: cur=1, best=6."
  ],
  "trap": "Do not initialize best=0 for a required nonempty subarray. On all-negative input, the correct answer is the greatest element.",
  "qs": [
   {
    "question": "What is the result for [-8,-2,-5]?",
    "correct": "-2",
    "options": [
     "0",
     "-15",
     "-2"
    ],
    "why": "The subarray must be nonempty."
   },
   {
    "question": "What is Kadane's complexity?",
    "correct": "O(n)",
    "options": [
     "O(log n)",
     "O(n)",
     "O(n²)"
    ],
    "why": "One traversal is sufficient."
   }
  ],
  "task": "Implement Kadane for [4,-1,2,1,-7,3]; also test [-8,-2,-5] and [7].",
  "hint": "Initialize cur and best with the first element.",
  "expected": "6; -2; 7.",
  "ref": ""
 }
];
const ANSWER_TRANSLATIONS={"1.1-0":{"Menghitung nilai kuis":"Calculates quiz scores","Menerjemahkan dan memeriksa kode":"Checks and translates code","Menyimpan nama pengguna":"Stores user names"},"1.1-1":{"AB dalam satu baris":"AB on one line","A dan B terpisah baris":"A and B on separate lines","B saja":"B only"},"1.2-0":{"var":"var","let":"let","String":"String"},"1.2-1":{"Ya, karena hasil hitung":"Yes, because it is computed","Ya, karena integer":"Yes, because it is an integer","Tidak, let cukup":"No, let is sufficient"},"1.3-0":{"-128 sampai 127":"-128 to 127","0 sampai 256":"0 to 256","0 sampai 255":"0 to 255"},"1.3-1":{"false":"false","()":"()","0":"0"},"1.4-0":{"4.0":"4.0","3.0":"3.0","3.75":"3.75"},"1.4-1":{"Int64.parse(x)":"Int64.parse(x)","Int64(x) untuk teks":"Int64(x) for text","x.toString()":"x.toString()"},"1.5-0":{"2":"2","3":"3","3.4":"3.4"},"1.5-1":{"Int64 nilai lama":"Int64 containing the original value","Bool":"Bool","Unit":"Unit"},"1.6-0":{"false":"false","1":"1","true":"true"},"1.6-1":{"Hanya bila angka negatif":"Only for a negative number","Tidak":"No","Selalu":"Always"},"1.7-0":{"6":"6","8":"8","14":"14"},"1.7-1":{"6":"6","24":"24","15":"15"},"1.8-0":{"7980 Wh":"7.98 kWh","7980 kWh":"7980 kWh","239.4 Wh":"79.8 kWh"},"1.8-1":{"359100":"No: use >","11970":"Only if the bill is odd","364100":"Yes: use >="},"2.1-0":{"B":"A","A":"B","Remedial":"Invalid"},"2.1-1":{"Hanya pertama":"Before if","Hanya kedua":"After every branch","Keduanya berjalan":"When all previous conditions are false"},"2.2-0":{"4":"Add","6":"Invalid","5":"View"},"2.2-1":{"Mengulang loop":"1..3","Menangkap alternatif lain":"0..3","Selalu jalan pertama":"0..=3"},"2.3-0":{"5":"for","15":"do-while","10":"while"},"2.3-1":{"do-while":"15","while":"10","for":"5"},"2.4-0":{"12 kali":"Skips to the next iteration","7 kali":"Stops every loop","4 kali":"Restarts the program"},"2.4-1":{"Seluruh program":"5","Semua loop luar":"3","Inner loop terdekat":"6"},"2.5-0":{"Valid":"Int64 always","None":"Rune only","Invalid":"String (or an Option containing it)"},"2.5-1":{"Mengulang input":"Hours are always positive","Memberi fallback":"Hours lie in the allowed range","Memaksa konversi integer":"Hours are always even"},"3.1-0":{"v dan i":"225.0","Float64":"44.0","220.0 dan 5.0":"1100.0"},"3.1-1":{"Int64":"String always","Unit":"Unit","String":"Float64 always"},"3.2-0":{"Main":"9","Overload dua parameter":"20","Overload satu parameter":"16"},"3.2-1":{"1500":"15000","0":"20000","2000":"10"},"3.3-0":{"n <= 1 (untuk n nonnegatif)":"n <= 1","n > 1":"n > 1","n % 2 == 0":"n % 2 == 0"},"3.3-1":{"25":"25","15":"15","120":"120"},"3.4-0":{"Selalu lebih cepat":"They are always faster","Tidak punya parameter":"They cannot have parameters","Lebih mudah diuji untuk input sama":"Same inputs yield consistent results without side effects"},"3.4-1":{"Return type":"Return types","Input dan tampilan":"Input and display","Nama parameter":"Parameter names"},"4.1-0":{"1":"1","3":"3","4":"4"},"4.1-1":{"O(n)":"O(n)","O(1)":"O(1)","O(n²)":"O(n²)"},"4.2-0":{"Jumlah elemen berubah":"When the element count changes","Tidak boleh ada elemen":"When elements are prohibited","Hanya satu angka":"When there is only one decimal number"},"4.2-1":{"12":"12","18":"18","15":"15"},"4.3-0":{"Float64":"Float64","Rune":"Rune","Set":"Set"},"4.3-1":{"String dengan Rune saja":"Only Strings with Runes","Key dengan value":"Keys with values","Dua indeks wajib berurutan":"Only consecutive indices"},"4.4-0":{"4":"4","3":"3","2":"2"},"4.4-1":{"O(r*c)":"O(r*c)","O(r+c)":"O(r+c)","O(1)":"O(1)"},"4.5-0":{"20 lalu 10":"20 then 10","10 lalu 20":"10 then 20","Acak":"Random order"},"4.5-1":{"Stack saja":"Stack only","Float64":"Float64","Queue":"Queue"},"5.1-0":{"Status pesanan terbatas":"A limited set of order statuses","Semua nilai tegangan kontinu":"All continuous voltages","Angka acak tak terbatas":"Unlimited random numbers"},"5.1-1":{"Batal":"Cancelled","Menunggu":"Pending","Lunas":"Paid"},"5.2-0":{"Angka 0":"The number 0","False selalu":"Always false","Tidak ada nilai":"No value"},"5.2-1":{"Mengubah langsung ke Bool":"Cast directly to Bool","match Some dan None":"Match both Some and None","Membagi dengan 0":"Divide by zero"},"5.3-0":{"Kunci map":"A map key","Nilai payload":"The payload value","Nama class":"A class name"},"5.3-1":{"Semua kemungkinan ditangani":"All possible cases are handled","Selalu sukses":"The result is always successful","Tidak ada cabang":"There are no branches"},"6.1-0":{"Compiler":"Compiler","Operator":"Operator","Object":"Object"},"6.1-1":{"Mencetak pesan wajib":"Mandatory output","Inisialisasi object":"Initializing an object","Mengurutkan array otomatis":"Automatically sorting arrays"},"6.2-0":{"saldo negatif":"balance must be negative","saldo >= 0":"balance >= 0","saldo selalu 100":"balance is always 100"},"6.2-1":{"Melindungi keadaan":"Protect object state","Membuat angka lebih besar":"Make integers bigger","Menghapus compiler":"Remove the compiler"},"6.3-0":{"Interface":"Interface","String":"String","Array":"Array"},"6.3-1":{"Integer division":"Integer division","Modulo":"Modulo","Polymorphism":"Polymorphism"},"6.4-0":{"Selalu object identitas":"Always shared object identity","Hanya String":"Only a String","Koordinat sebagai nilai":"Coordinates as values"},"6.4-1":{"Rekursi tanpa base":"Recursion without a base case","Komposisi":"Composition","Operator %":"The % operator"},"7.1-0":{"Kata kunci print":"A printing keyword","Parameter tipe":"A type parameter","Nilai integer wajib":"A mandatory integer value"},"7.1-1":{"Reuse dengan type safety":"Reuse with type safety","Menghilangkan tipe":"Removing types","Selalu lebih cepat":"Always faster execution"},"7.2-0":{"Fungsi sebagai parameter atau hasil":"A function","Hanya Float64":"Only Float64","Hanya enum":"Only an enum"},"7.2-1":{"49":"49","7":"7","14":"14"},"7.3-0":{"Mengurutkan wajib":"Always sort","Mengompilasi kode":"Compile source code","Seleksi elemen":"Select elements"},"7.3-1":{"Mendefinisikan kelas":"Defining a class","Menjumlah semua hasil":"Summing results","Menduplikasi array wajib":"Always duplicating data"},"7.4-0":{"Semua logic error":"Every logic error","Kegagalan saat runtime yang dilempar":"Thrown runtime failures","Semua syntax error":"Every syntax error"},"7.4-1":{"Validasi sebelum membagi":"Validate before division","Selalu ignore":"Always ignore it","Ubah ke Rune":"Convert it to Rune"},"7.5-0":{"Persis format yang diminta":"Exactly the specified format","Selalu dengan label Nama":"Always labeled Name","Selalu dengan emoji":"Decorated with emojis"},"7.5-1":{"Abaikan selalu":"Always ignore it","Ubah ke Bool":"Convert the file to Bool","Kelola/tutup resource sesuai API":"Release or close the resource as required"},"7.6-0":{"Semua data immutable pasti race":"All immutable data always","Satu loop biasa":"A simple single-thread loop","Akses bersama tak terkoordinasi":"Uncoordinated shared access"},"7.6-1":{"Mengubah compiler":"Changing the compiler","Mengambil hasil tugas dan menunggu bila perlu":"Retrieving the result and waiting if necessary","Menghapus tipe":"Removing a type"},"7.7-0":{"Semua bug selamanya":"Every future bug","Bug lama kembali":"An old bug returning","Kebutuhan compiler":"The need for a compiler"},"7.7-1":{"Tipe, ABI dan lifetime":"Types, ABI and lifetimes","Hanya warna terminal":"Only terminal color","Tidak ada kontrak":"No contract"},"8.1-0":{"O(n²)":"O(n²)","O(n)":"O(n)","O(log n)":"O(log n)"},"8.1-1":{"O(n²)":"O(n²)","O(2^n)":"O(2^n)","O(n log n)":"O(n log n)"},"8.2-0":{"Selalu tidak terurut":"Unsorted data","Harus Float64":"Float64 values only","Urut atau predikat monoton":"Sorted data or a monotonic predicate"},"8.2-1":{"O(2^n)":"O(2^n)","O(log n)":"O(log n)","O(n²)":"O(n²)"},"8.3-0":{"O(log n)":"O(log n)","O(n²)":"O(n²)","O(1)":"O(1)"},"8.3-1":{"Urutan relatif key sama terjaga":"Relative order of equal keys","Tidak ada pertukaran":"No swaps at all","Selalu O(n)":"Always O(n)"},"8.4-0":{"0":"0","a[0] wajib":"Always a[0]","-1":"−1"},"8.4-1":{"P[r]-P[l]":"P[r]−P[l]","P[r+1]+P[l]":"P[r+1]+P[l]","P[r+1]-P[l]":"P[r+1]−P[l]"},"8.5-0":{"Hitung ulang selalu":"Always recompute the entire sum","Jumlah seluruh array":"Sum the entire array","Tambah kanan, kurangi kiri":"Add right, subtract left"},"8.5-1":{"O(2^n)":"O(2^n)","O(n)":"O(n)","O(n*k) wajib":"O(n*k) necessarily"},"8.6-0":{"Ya jika data integer":"Yes for integers","Tidak, perlu bukti":"No, it requires proof","Ya untuk semua persoalan":"Yes for every problem"},"8.6-1":{"Keluar sebelum masuk":"Departures before arrivals","Masuk sebelum keluar selalu":"Always arrivals first","Abaikan semua event":"Ignore all events"},"8.7-0":{"Ada satu cara tidak mengambil langkah":"There is one empty way to take no steps","Tidak ada cara":"There are no ways","Indeks adalah 1":"The index is 1"},"8.7-1":{"Semua kode sumber":"All source code","Tipe Rune saja":"Only Runes","Hasil submasalah":"Subproblem results"},"8.8-0":{"Stack saja":"Stack only","Hash tanpa urutan":"Unordered hash","Queue":"Queue"},"8.8-1":{"Tidak pernah":"Never","Enqueue":"At enqueue","Selalu setelah queue kosong":"Only when the queue is empty"},"8.9-0":{"Hanya Rune":"Rune only","Nonnegatif":"Nonnegative","Negatif arbitrer":"Arbitrary negative"},"8.9-1":{"Jarak baru lebih kecil":"When the new distance is smaller","Jarak baru lebih besar":"When it is larger","Keduanya selalu":"Always"},"8.10-0":{"Setiap edge sekali":"Every edge","Setiap vertex sekali wajib":"Every vertex necessarily","Hanya edge minimum":"Only minimum-weight edges"},"8.10-1":{"4 degree ganjil":"Four odd degrees","Semua vertex terputus":"Disconnected vertices","Terhubung pada vertex aktif dan tepat 2 degree ganjil":"Connected positive-degree vertices and exactly two odd degrees"},"8.11-0":{"0":"0","-15":"-15","-2":"-2"},"8.11-1":{"O(log n)":"O(log n)","O(n)":"O(n)","O(n²)":"O(n²)"}};
