// Render the question bank's $inline$ and [[display]] expressions as native MathML.
const renderMathsText = (() => {
  const namespace = "http://www.w3.org/1998/Math/MathML";
  function node(tag, ...children) {
    const element = document.createElementNS(namespace, tag);
    element.append(...children);
    return element;
  }

  function expression(source, display) {
    const tokens = source.match(/\d+|[^\s]/gu) || [];
    let index = 0;

    function atom() {
      const token = tokens[index++];
      if (token === "(") {
        const content = row(")");
        return node("mrow", node("mo", "("), content, node("mo", ")"));
      }
      if (token === "{") return row("}");
      if (token === "√") return node("msqrt", atom());
      if (token === "-" || token === "−") return node("mrow", node("mo", "−"), atom());
      if (/^\d+$/.test(token)) return node("mn", token);
      if (/^\p{L}$/u.test(token)) return node("mi", token);
      return node("mo", token);
    }

    function power() {
      const base = atom();
      const exponent = { "²": "2", "³": "3" }[tokens[index]];
      if (!exponent) return base;
      index++;
      return node("msup", base, node("mn", exponent));
    }

    function row(end) {
      const parts = [];
      while (index < tokens.length && tokens[index] !== end) {
        const token = tokens[index];
        if ("+−-±×=≠<>≤≥,;:".includes(token)) {
          parts.push(node("mo", token === "-" ? "−" : token));
          index++;
          continue;
        }
        let part = power();
        if (tokens[index] === "/") {
          index++;
          part = node("mfrac", part, power());
        }
        parts.push(part);
      }
      if (end) index++;
      return node("mrow", ...parts);
    }

    const math = node("math", row());
    if (display) math.setAttribute("display", "block");
    return math;
  }

  return (element, text) => {
    const parts = text.split(/(\[\[[^\]]+\]\]|\$[^$]+\$)/g);
    element.replaceChildren(...parts.map((part, i) => {
      if (i % 2 === 0) return part;
      if (part.startsWith("$")) return expression(part.slice(1, -1), false);
      const line = document.createElement("span");
      line.className = "maths-equation";
      line.append(expression(part.slice(2, -2), true));
      return line;
    }));
    return element;
  };
})();
