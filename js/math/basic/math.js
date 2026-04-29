// =====================
// GENERAL SOLVER (ULTRA PRO 🔥)
// =====================

function solveGeneral(expression){

  try{

    // =====================
    // CLEAN INPUT
    // =====================
    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"");

    // =====================
    // SYMBOL REPLACEMENT
    // =====================
    clean = clean
      .replace(/×/g,"*")
      .replace(/÷/g,"/")
      .replace(/\^/g,"**")
      .replace(/π/g,"Math.PI")
      .replace(/\be\b/g,"Math.E"); // 🔥 safe e

    // =====================
    // FUNCTION SUPPORT 🔥
    // =====================
    clean = clean
      .replace(/sqrt\(([^)]+)\)/gi,"Math.sqrt($1)")
      .replace(/log\(([^)]+)\)/gi,"Math.log10($1)")
      .replace(/ln\(([^)]+)\)/gi,"Math.log($1)")
      .replace(/abs\(([^)]+)\)/gi,"Math.abs($1)")
      .replace(/sin\(([^)]+)\)/gi,"Math.sin(($1)*Math.PI/180)")
      .replace(/cos\(([^)]+)\)/gi,"Math.cos(($1)*Math.PI/180)")
      .replace(/tan\(([^)]+)\)/gi,"Math.tan(($1)*Math.PI/180)");

    // =====================
    // PERCENTAGE SUPPORT 🔥
    // =====================
    clean = clean.replace(/(\d+)%/g,"($1/100)");

    // =====================
    // SECURITY CHECK 🔥 (STRONG)
    // =====================
    if(!/^[0-9+\-*/().,MathPIElogabsincoztan]+$/i.test(clean)){
      throw new Error("Invalid Expression");
    }

    // =====================
    // CALCULATE
    // =====================
    let result = Function('"use strict"; return (' + clean + ')')();

    // =====================
    // FORMAT RESULT
    // =====================
    if(typeof result === "number"){
      result = parseFloat(result.toFixed(6)).toString();
    }

    // =====================
    // SIMPLIFY RESULT 🔥
    // =====================
    result = simplifyExpression(result);

    // =====================
    // STEPS (TEACHER STYLE)
    // =====================
    let steps = [
      `📘 Given: ${expression}`,
      `📗 Converted: ${clean}`,
      `📙 Applying math rules`,
      `📕 Final Answer: ${result}`
    ];

    return {
      answer: `✅ ${result}`,
      steps: steps
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: [
        "Invalid or unsupported expression",
        "Try: 5 + 3 * 2",
        "Try: sqrt(16)",
        "Try: sin(30)"
      ]
    };
  }
}