// Original questions; variants use exact integer or fractional arithmetic.
const MATHS_AREAS = (() => {
  const zhRules = [
    [/^1\. Quadratic basics and solving$/, "1. 二次方程基礎與解法"],
    [/^2\. Discriminant and types of roots$/, "2. 判別式與根的種類"],
    [/^3\. Unknown coefficients and ranges$/, "3. 未知係數與取值範圍"],
    [/^4\. Sum and product of roots$/, "4. 根的和與積"],
    [/^5\. Build equations from new roots$/, "5. 由新根建立方程"],
    [/^6\. Mixed exam applications$/, "6. 綜合應用題"],
    [/^Quadratic basics and solving$/, "二次方程基礎與解法"],
    [/^Discriminant and types of roots$/, "判別式與根的種類"],
    [/^Unknown coefficients and ranges$/, "未知係數與取值範圍"],
    [/^Sum and product of roots$/, "根的和與積"],
    [/^Build equations from new roots$/, "由新根建立方程"],
    [/^Mixed exam applications$/, "綜合應用題"],
    [/^An equation is like a balanced scale: do the same thing to both sides$/, "方程就像一座平衡的天秤：兩邊要做相同的運算"],
    [/^A quadratic has an$/, "二次方程含有"],
    [/^term$/, "項"],
    [/^Arrange it as$/, "整理成"],
    [/^, with$/, "，其中"],
    [/^A root is a value of$/, "根是指數值"],
    [/^that makes the equation true$/, "能令方程成立"],
    [/^Factor if you can; otherwise use the quadratic formula$/, "若可以，先因式分解；否則使用二次公式"],
    [/^The$/, "該"],
    [/^means try both signs$/, "表示要分別代入正、負號"],
    [/^For$/, "對於"],
    [/^, find two numbers that add to$/, "為例，找出兩個相加等於"],
    [/^and multiply to (-?\d+)$/, (_, n) => `而相乘等於 ${n}`],
    [/^and$/, "以及"],
    [/^So$/, "因此"],
    [/^One factor must be zero, giving$/, "其中一個因式必須等於零，因此"],
    [/^or$/, "或"],
    [/^Solve the following equation by factorisation$/, "用因式分解法解以下方程"],
    [/^Find two numbers whose sum is (-?\d+) and whose product is (-?\d+): (-?\d+) and (-?\d+)$/, (_, sum, product, first, second) =>
      `找出兩個數，其和為 ${sum}、乘積為 ${product}：${first} 和 ${second}`],
    [/^Factor the left side as$/, "把左邊因式分解為"],
    [/^If a product is zero, at least one factor must be zero$/, "若乘積等於零，至少有一個因式必須等於零"],
    [/^Set each factor equal to zero$/, "令每個因式分別等於零"],
    [/^Check both answers in the original equation$/, "把兩個答案代回原方程檢查"],
    [/^\(repeated\)$/, "（重根）"],
    [/^Both factors give the same root$/, "兩個因式都得出相同的根"],
    [/^Use the quadratic formula to solve the following equation$/, "用二次公式解以下方程"],
    [/^Read the signed coefficients: a = (-?\d+), b = (-?\d+), c = (-?\d+)$/, (_, a, b, c) =>
      `辨認各係數的正負號：a = ${a}、b = ${b}、c = ${c}`],
    [/^Calculate the discriminant$/, "計算判別式"],
    [/^Substitute in$/, "代入"],
    [/^sign gives the plus and minus cases; simplify both$/, "符號代表分別考慮加、減兩種情況，並化簡兩者"],
    [/^Give your answers in exact form$/, "答案請用精確形式表示"],
    [/^Read the signs carefully$/, "仔細辨認正負號"],
    [/^Substitute in the formula$/, "代入公式"],
    [/^Since$/, "由於"],
    [/^, simplify as follows$/, "，化簡如下"],
    [/^Consider the equation$/, "考慮方程"],
    [/^\(a\) State whether the equation has any real roots$/, "（a）說明此方程是否有實根"],
    [/^\(b\) Find its complex roots$/, "（b）求其複數根"],
    [/^No real roots$/, "沒有實根"],
    [/^In complex numbers$/, "在複數範圍內"],
    [/^Rearrange to$/, "移項整理為"],
    [/^A real square cannot be negative$/, "實數的平方不可能是負數"],
    [/^, so$/, "，所以"],
    [/^Write$/, "把"],
    [/^as$/, "寫成"],
    [/^to give the roots in simplified exact form$/, "，即可得到化簡後的精確根"],
    [/^For a quadratic equation with real coefficients and$/, "對於實係數二次方程，若"],
    [/^, the sign of the discriminant$/, "，判別式"],
    [/^tells you what kind of roots to expect$/, "的正負可判斷根的種類"],
    [/^Positive means two distinct real roots; zero means one repeated real root; negative means no real roots$/, "判別式為正表示有兩個相異實根；為零表示有一個重根；為負則沒有實根"],
    [/^This works because$/, "這是因為"],
    [/^is under the square root in the quadratic formula$/, "位於二次公式的平方根內"],
    [/^If complex answers are requested, use$/, "若題目要求複數答案，使用"],
    [/^to handle a negative discriminant$/, "處理負判別式"],
    [/^The plus and minus cases match, so$/, "加、減兩種情況相同，因此"],
    [/^is a repeated root$/, "是重根"],
    [/^\(a\) Calculate the discriminant$/, "（a）計算判別式"],
    [/^\(b\) Hence, state the nature of the roots without solving the equation$/, "（b）因此，不解方程而說明根的性質"],
    [/^; two distinct real roots$/, "；兩個相異實根"],
    [/^In$/, "在"],
    [/^Substitute the coefficients$/, "代入各係數"],
    [/^A positive number has a positive square root, so$/, "正數有正的平方根，因此"],
    [/^give different real answers$/, "會得出不同的實數答案"],
    [/^; one repeated real root$/, "；一個重根"],
    [/^, the plus and minus branches give the same real answer$/, "時，加、減兩種情況會得出相同的實數答案"],
    [/^; no real roots$/, "；沒有實根"],
    [/^The square of a real number cannot be negative, so$/, "實數的平方不可能是負數，因此"],
    [/^is not real$/, "不是實數"],
    [/^Sometimes a letter such as$/, "有時，像"],
    [/^stands for a number we have not chosen yet$/, "這樣的字母代表尚未確定的數"],
    [/^Write$/, "寫出"],
    [/^using that letter, then use$/, "用該字母表示，然後使用"],
    [/^for the type of roots asked for$/, "判斷題目所問的根的種類"],
    [/^At least one real root means$/, "至少有一個實根表示"],
    [/^also affects the$/, "亦會影響"],
    [/^coefficient, check that coefficient is not zero$/, "係數，亦須檢查該係數不為零"],
    [/^to have two distinct real roots, require$/, "要有兩個相異實根，必須符合"],
    [/^Add$/, "兩邊同加"],
    [/^to both sides$/, ""],
    [/^If$/, "若"],
    [/^, so$/, "，所以"],
    [/^At$/, "當"],
    [/^the roots are equal, so we leave it out$/, "時兩根相等，因此要排除"],
    [/^Find all real values of$/, "求所有實數"],
    [/^for which the equation has a repeated root$/, "使方程有重根"],
    [/^Here$/, "此處"],
    [/^A repeated root requires$/, "有重根須符合"],
    [/^Both ([-−]?\d+) and ([-−]?\d+) square to ([-−]?\d+)$/, (_, a, b, c) => `${a} 和 ${b} 的平方都是 ${c}`],
    [/^Find the range of values of$/, "求"],
    [/^for which the equation has no real roots$/, "使方程沒有實根的取值範圍"],
    [/^No real roots means$/, "沒有實根表示"],
    [/^The distance of$/, "與零的距離"],
    [/^from zero must be less than (-?\d+)$/, (_, n) => `必須小於 ${n}`],
    [/^This gives$/, "因此得出"],
    [/^Do not include either endpoint: there the root is repeated, not absent$/, "兩個端點都不包括在內：端點處有重根，而非沒有實根"],
    [/^for which the equation has two distinct real roots$/, "使方程有兩個相異實根的取值範圍"],
    [/^Compute the discriminant$/, "計算判別式"],
    [/^Two distinct real roots require$/, "有兩個相異實根須符合"],
    [/^Divide by positive (-?\d+), keeping the inequality direction$/, (_, n) => `除以正數 ${n}，不等號方向維持不變`],
    [/^Find the real values of$/, "求實數"],
    [/^for which this is a quadratic equation with distinct real roots$/, "使此方程為有兩個相異實根的二次方程"],
    [/^First require$/, "首先要求"],
    [/^, otherwise the equation is linear$/, "，否則此方程會變成一次方程"],
    [/^Calculate$/, "計算"],
    [/^Require$/, "要求"],
    [/^, giving$/, "，得出"],
    [/^Remove$/, "從該範圍中排除"],
    [/^from that range$/, "後即為所求範圍"],
    [/^for which the equation has at least one real root$/, "使方程至少有一個實根的取值範圍"],
    [/^At least one real root includes both a repeated root and two distinct roots$/, "至少有一個實根包括有重根及有兩個相異根兩種情況"],
    [/^Use$/, "使用"],
    [/^Reorder to$/, "重新整理為"],
    [/^and divide by (-?\d+)$/, (_, n) => `，再除以 ${n}`],
    [/^Keep$/, "保留"],
    [/^because$/, "，因為"],
    [/^You can find what two roots add up to and multiply to without finding the roots$/, "不用求出兩個根，也可以求出它們的和與積"],
    [/^Call them$/, "設兩根為"],
    [/^Expanding$/, "展開"],
    [/^shows$/, "可得"],
    [/^Keep the signs, and remember to divide by$/, "注意正負號，並記得除以"],
    [/^For squares, expand$/, "要求平方和，展開"],
    [/^and subtract$/, "再減去"],
    [/^, the sum is$/, "，根的和為"],
    [/^and the product is$/, "而根的積為"],
    [/^Then$/, "因此"],
    [/^Let$/, "設"],
    [/^be the roots of$/, "為方程的兩根"],
    [/^Without solving the equation, find$/, "不解方程，求"],
    [/^\(a\)$/, "（a）"],
    [/^\(b\)$/, "（b）"],
    [/^Compare with$/, "與"],
    [/^:$/, "比較："],
    [/^The sum is$/, "根的和為"],
    [/^; the product is$/, "；根的積為"],
    [/^Find$/, "求"],
    [/^without solving the equation$/, "，不解方程"],
    [/^Get the sum$/, "先求根的和"],
    [/^and product$/, "及根的積"],
    [/^, subtract$/, "，再減去"],
    [/^from$/, ""],
    [/^Substitute the values$/, "代入數值"],
    [/^Without solving the equation, find the value of$/, "不解方程，求"],
    [/^Vieta gives$/, "根與係數關係給出"],
    [/^Neither root is zero$/, "兩根都不為零"],
    [/^Use a common denominator$/, "通分"],
    [/^Expand$/, "展開"],
    [/^to get$/, "可得"],
    [/^to see that$/, "可得"],
    [/^The sum of the roots of$/, "方程的根的和"],
    [/^is (-?\d+)$/, (_, n) => `是 ${n}`],
    [/^Find the product of the roots$/, "求根的乘積"],
    [/^The product is$/, "根的乘積為"],
    [/^By Vieta$/, "根與係數關係給出"],
    [/^, so$/, "，所以"],
    [/^Use$/, "使用"],
    [/^to find the product$/, "求根的乘積"],
    [/^\(a\) Find$/, "（a）求"],
    [/^\(b\) Find the product of the roots$/, "（b）求根的乘積"],
    [/^\(b\) The product is$/, "（b）根的乘積為"],
    [/^To build a quadratic, first find the sum$/, "要建立二次方程，先求根的和"],
    [/^and product$/, "及根的乘積"],
    [/^of the roots you want$/, ""],
    [/^Then use$/, "然後使用"],
    [/^This is monic, meaning the$/, "這是首一方程，意思是"],
    [/^coefficient is (-?\d+)$/, (_, n) => `的係數為 ${n}`],
    [/^You can multiply the whole equation to clear fractions without changing its roots$/, "整條方程可以同乘一個數以消去分數，而不會改變其根"],
    [/^For reciprocals, check that neither root is zero$/, "求倒數時，先檢查兩根都不為零"],
    [/^If the new roots are (-?\d+) and$/, (_, n) => `若新根為 ${n} 和`],
    [/^, the sum is (-?\d+) and the product is$/, (_, n) => `，根的和為 ${n}，根的積為`],
    [/^, so the equation is$/, "，因此方程為"],
    [/^Expanding$/, "展開"],
    [/^checks it$/, "可作驗算"],
    [/^Form a monic quadratic equation whose roots are$/, "建立一條首一二次方程，其根為"],
    [/^The original sum is$/, "原來根的和為"],
    [/^The new sum is$/, "新根的和為"],
    [/^The new product is given by$/, "新根的乘積為"],
    [/^with the new sum and product$/, "，代入新根的和與乘積"],
    [/^Form a quadratic equation with integer coefficients whose roots are$/, "建立一條整數係數的二次方程，其根為"],
    [/^, both reciprocals exist$/, "，因此兩個倒數都存在"],
    [/^; the new product is$/, "；新根的乘積為"],
    [/^Substitute these values$/, "代入這些數值"],
    [/^Multiply by$/, "兩邊同乘"],
    [/^The original sum and product are$/, "原來根的和與乘積分別為"],
    [/^The sum of the squares is$/, "平方和為"],
    [/^Their product is$/, "它們的乘積為"],
    [/^and change all signs for a positive leading coefficient$/, "，並把所有項的符號改變，使首項係數為正"],
    [/^The roots of a monic quadratic equation are$/, "一條首一二次方程的根為"],
    [/^Form the equation$/, "列出方程"],
    [/^Add the roots: the square-root terms cancel, giving (-?\d+)$/, (_, n) => `把兩根相加：平方根項互相抵消，得 ${n}`],
    [/^Multiply the roots$/, "把兩根相乘"],
    [/^Substitute the sum and product into$/, "把根的和與乘積代入"],
    [/^The old sum is (-?\d+) and the old product is$/, (_, n) => `原來根的和為 ${n}，根的乘積為`],
    [/^Doubling both roots doubles their sum to (-?\d+), but quadruples their product to ([-−]?\d+)$/, (_, a, b) => `兩根都乘以 2，根的和也乘以 2，變成 ${a}；但根的乘積會乘以 4，變成 ${b}`],
    [/^Read what the question wants before picking a method$/, "選擇方法前，先看清楚題目要求"],
    [/^In a word problem, name the unknown and write an equation$/, "解應用題時，先為未知數命名，再列出方程"],
    [/^On a graph, x-intercepts are roots; touching the x-axis means a repeated root$/, "在圖像上，x 軸截點就是方程的根；圖像與 x 軸相切表示有重根"],
    [/^When combining clues, check the discriminant, the signs of the roots, and whether your answers are allowed in the original problem$/, "綜合不同線索時，檢查判別式、根的正負，以及答案是否符合原題條件"],
    [/^A rectangle has perimeter (-?\d+) cm and area (-?\d+) cm²$/, (_, p, a) => `長方形的周界為 ${p} 厘米，面積為 ${a} 平方厘米`],
    [/^If one side is$/, "若其中一邊為"],
    [/^, the other is$/, "，另一邊則為"],
    [/^The sides are (-?\d+) cm and (-?\d+) cm$/, (_, a, b) => `兩邊長分別為 ${a} 厘米和 ${b} 厘米`],
    [/^A rectangle has a perimeter of (-?\d+) cm and an area of (-?\d+) cm²$/, (_, p, a) => `一個長方形的周界為 ${p} 厘米，面積為 ${a} 平方厘米`],
    [/^\(a\) Find the lengths of its sides$/, "（a）求兩邊的長度"],
    [/^\(b\) Explain why interchanging the two lengths does not give a different rectangle$/, "（b）解釋為甚麼互換兩邊的長度並不會形成不同的長方形"],
    [/^\(a\) (-?\d+) cm and (-?\d+) cm$/, (_, a, b) => `（a）${a} 厘米和 ${b} 厘米`],
    [/^\(b\) Swapping them only changes which side is called the length$/, "（b）互換兩邊只會改變哪一邊稱為長邊"],
    [/^Let the sides be$/, "設兩邊為"],
    [/^: their sum is half the perimeter$/, "：兩邊之和等於周界的一半"],
    [/^The area gives$/, "由面積可得"],
    [/^Rearrange to obtain$/, "整理得"],
    [/^Factor as$/, "因式分解為"],
    [/^Each root gives the other root for the other side$/, "每個根都會給出另一邊的長度"],
    [/^Consider the graph$/, "考慮圖像"],
    [/^\(a\) Find the value of$/, "（a）求"],
    [/^for which the graph touches the$/, "使圖像與"],
    [/^-axis$/, "軸相切"],
    [/^\(b\) Find the coordinates of the point of contact$/, "（b）求切點的座標"],
    [/^At an$/, "在"],
    [/^-intercept$/, "軸截點處，"],
    [/^Touching without crossing means the quadratic has a repeated root$/, "相切而不穿過表示二次方程有重根"],
    [/^Set the discriminant to zero$/, "令判別式等於零"],
    [/^The repeated root is$/, "重根為"],
    [/^, so the$/, "，所以"],
    [/^-coordinate is (-?\d+)$/, (_, n) => `座標為 ${n}`],
    [/^Given that$/, "已知"],
    [/^, find all possible values of$/, "，求所有可能的"],
    [/^Express the sum of the squares in terms of$/, "用"],
    [/^Set$/, "令"],
    [/^Both values work: the discriminant is$/, "兩個值都符合：判別式為"],
    [/^, positive at both$/, "，兩者均為正"],
    [/^It is given that (-?\d+) is a root of$/, (_, n) => `已知方程的一個根為 ${n}`],
    [/^\(b\) Find the other root$/, "（b）求另一個根"],
    [/^\(b\) The other root is$/, "（b）另一個根為"],
    [/^Substitute$/, "代入"],
    [/^to get$/, "得出"],
    [/^The product of the roots is$/, "根的乘積為"],
    [/^Divide$/, "把"],
    [/^by the known root (-?\d+) to get$/, (_, n) => `除以已知根 ${n}，得出`],
    [/^differ by ([-−]?\d+)$/, (_, n) => `相差 ${n}`],
    [/^Find the value of$/, "求"],
    [/^and the two roots$/, "及兩個根"],
    [/^; the roots are (-?\d+) and (-?\d+)$/, (_, a, b) => `；兩根為 ${a} 和 ${b}`],
    [/^The sum is (-?\d+), so the two roots average (-?\d+)$/, (_, s, avg) => `根的和為 ${s}，因此兩根的平均值為 ${avg}`],
    [/^They are (-?\d+) apart, so one is (-?\d+) below (-?\d+) and the other (-?\d+) above (-?\d+)$/, (_, d, a, mid, b) => `兩根相差 ${d}，因此一個比 ${mid} 小 ${a}，另一個比 ${mid} 大 ${b}`],
    [/^The product is$/, "根的乘積為"],
    [/^, which equals$/, "，而這等於"],
    [/^Can it have two positive real roots when$/, "當"],
    [/^Explain your answer$/, "解釋你的答案"],
    [/^\?$/, "？"],
    [/^when$/, "當"],
    [/^No$/, "不會"],
    [/^There are no real roots$/, "方程沒有實根"],
    [/^to obtain$/, "，得出"],
    [/^Compute$/, "計算"],
    [/^Check whether roots exist before trying to classify their signs$/, "先檢查是否有根，再判斷根的正負"],
    [/^\(a\) State the values of$/, "（a）指出"],
    [/^for which the equation is undefined$/, "會令方程無定義的數值"],
    [/^\(b\) Solve the equation, giving your answers in exact form$/, "（b）解方程，答案請用精確形式表示"],
    [/^are excluded$/, "不包括在內"],
    [/^The denominators cannot be zero, so$/, "分母不能等於零，因此"],
    [/^Simplify to$/, "化簡為"],
    [/^Apply the quadratic formula$/, "套用二次公式"],
    [/^Neither value is excluded$/, "兩個數值都沒有被排除"],
    [/^for which the equation has two distinct positive roots$/, "使方程有兩個相異正根的取值範圍"],
    [/^The sum is (-?\d+), which is positive$/, (_, n) => `根的和為 ${n}，是正數`],
    [/^Both roots must have the same sign for both to be positive, so require product$/, "兩根要同號才可能同為正數，因此要求根的乘積"],
    [/^Combine both restrictions$/, "合併兩個限制條件"],
    [/^gives a zero root and$/, "會有一個零根，而"],
    [/^gives equal roots$/, "會有相等的根"],
    [/^One root of$/, "方程的一個根"],
    [/^is twice the other$/, "是另一個根的兩倍"],
    [/^Let the roots be$/, "設兩根為"],
    [/^Their sum is$/, "兩根之和為"],
    [/^So$/, "因此"],
    [/^The product$/, "根的乘積"],
    [/^equals$/, "等於"],
    [/^A student claims that$/, "一名學生聲稱"],
    [/^The roots of$/, "方程的根"],
    [/^has two real roots because the sum of its roots is (-?\d+) and their product is (-?\d+)$/, (_, s, p) => `有兩個實根，因為根的和為 ${s}，根的乘積為 ${p}`],
    [/^Is the student's claim correct$/, "該學生的說法正確嗎"],
    [/^Explain$/, "解釋"],
    [/^, so there are no real roots$/, "，因此沒有實根"],
    [/^The sum and product identities apply to roots, but do not say those roots are real$/, "根的和與積公式適用於根，但不能證明這些根是實數"],
    [/^A negative$/, "負的"],
    [/^rules out real roots$/, "表示沒有實根"],
    [/^Suppose that$/, "假設"],
    [/^has two real roots$/, "有兩個實根"],
    [/^such that$/, "並且"],
    [/^or explain why no such value exists$/, "，或解釋為何不存在這樣的數值"],
    [/^Impossible over the real numbers$/, "在實數範圍內不可能"],
    [/^The sum is (-?\d+), so the condition demands$/, (_, n) => `根的和為 ${n}，因此條件要求`],
    [/^the discriminant is$/, "判別式為"],
    [/^The proposed roots are not real$/, "所假設的根並非實數"],
    [/^A rectangle has a perimeter of (-?\d+) cm$/, (_, p) => `一個長方形的周界為 ${p} 厘米`],
    [/^Can its area be (-?\d+) cm²$/, (_, a) => `其面積可否為 ${a} 平方厘米`],
    [/^Justify your answer using a quadratic equation$/, "用二次方程證明你的答案"],
    [/^Its sides would be$/, "它的兩邊會是"],
    [/^An area of (-?\d+) would require$/, (_, a) => `面積為 ${a} 就必須符合`],
    [/^There is no real side length that satisfies both conditions$/, "沒有實數邊長能同時符合這兩個條件"]
  ];

  const translateProse = (text) => {
    const trimmed = text.trim();
    const punctuation = trimmed.match(/[.!?:;,]+$/)?.[0] || "";
    const phrase = punctuation ? trimmed.slice(0, -punctuation.length).trimEnd() : trimmed;
    const punctuationZh = (value) => value.replace(/[.!?:;,]/g, (mark) =>
      ({ ".": "。", "!": "！", "?": "？", ":": "：", ";": "；", ",": "，" })[mark]);
    if (!phrase) return text.replace(trimmed, punctuationZh(trimmed));
    for (const [pattern, translation] of zhRules) {
      const match = phrase.match(pattern);
      if (match) {
        const result = typeof translation === "function" ? translation(...match) : translation;
        return text.replace(trimmed, punctuationZh(result + punctuation));
      }
    }
    return text.replace(trimmed, punctuationZh(trimmed));
  };
  const translateZh = (text) => {
    if (/^[1-6]\. /.test(text)) {
      const title = translateProse(text);
      if (title !== text) return title.replace(/^([1-6])。/, "$1.");
    }
    let translated = text
      .replace(/^For (\$[^$]*\$), find two numbers that add to /, (_, equation) =>
        `以${equation}為例，找出兩個相加等於 `)
      .replace(/^For (\$[^$]*\$) to have two distinct real roots, require /, (_, equation) =>
        `要使${equation}有兩個相異實根，必須符合 `)
      .split(/(\[\[[\s\S]*?\]\]|\$[^$]*\$)/g)
      .map((part, index) => index % 2 ? part : part.split(/(?<=[.!?])(?=\s|$)|(?<=\n)/g).map(translateProse).join(""))
      .join("")
      .replace(/[ \t]+(?=\[\[|\$)/g, "")
      .replace(/(\]\]|\$)[ \t]+/g, "$1");
    translated = translated.replace(/([，。！？；：]) +/g, "$1").replace(/ +([，。！？；：])/g, "$1");
    return translated;
  };
  const signed = (n) => n < 0 ? ` − ${-n}` : ` + ${n}`;
  const quadratic = (a, b, c) => {
    const head = a === 1 ? "x²" : a === -1 ? "−x²" : `${a}x²`;
    const linear = b ? `${b < 0 ? " − " : " + "}${Math.abs(b) === 1 ? "" : Math.abs(b)}x` : "";
    return head + linear + (c ? signed(c) : "") + " = 0";
  };
  const factor = (root) => root ? `(x${signed(-root)})` : "x";
  const card = (question, answer, ...steps) => ({
    question, answer, steps,
    questionZh: translateZh(question), answerZh: translateZh(answer), stepsZh: steps.map(translateZh)
  });
  const area = (id, title, lesson, example, cards) => ({
    id, title, lesson, example,
    titleZh: translateZh(title), lessonZh: translateZh(lesson), exampleZh: translateZh(example),
    cards: cards.map((item) => ({ ...item, area: title }))
  });

  const foundations = [[1, 4], [-2, 5], [-6, -1], [0, 7], [3, 3], [-4, 2], [2, 8], [-7, 3],
    [-5, -2], [1, -8], [-3, -3], [0, -9]].map(([r, s]) =>
    card(`Solve the following equation by factorisation.[[${quadratic(1, -r - s, r * s)}]]`, r === s ? `$x = ${r}$ (repeated)` : `$x = ${r}$ or $x = ${s}$`,
      `Find two numbers whose sum is ${-r - s} and whose product is ${r * s}: ${-r} and ${-s}.`,
      `Factor the left side as $${factor(r)}${factor(s)}$. If a product is zero, at least one factor must be zero.`,
      `Set each factor equal to zero. ${r === s ? "Both factors give the same root." : "Check both answers in the original equation."}`));
  for (const [a, b, c] of [[2, -3, -2], [3, 2, -1], [2, 5, 2], [4, -4, 1]]) {
    const d = b * b - 4 * a * c;
    const root = Math.sqrt(d);
    const answer = d === 0 ? `$x = ${fraction(-b, 2 * a)}$ (repeated)` :
      `$x = ${fraction(-b + root, 2 * a)}$ or $x = ${fraction(-b - root, 2 * a)}$`;
    foundations.push(card(`Use the quadratic formula to solve the following equation.[[${quadratic(a, b, c)}]]`,
      answer, `Read the signed coefficients: a = ${a}, b = ${b}, c = ${c}.`,
      `Calculate the discriminant.[[Δ = (${b})² − 4(${a})(${c}) = ${d}]]`,
      `Substitute in $x = {−b ± √Δ}/{2a}$.[[x = {${-b} ± √${d}}/${2 * a}]]The $±$ sign gives the plus and minus cases; simplify both.`));
  }
  foundations.push(
    card("Use the quadratic formula to solve the following equation.[[2x² − 4x − 1 = 0]]Give your answers in exact form.",
      "$x = {2 ± √6}/2$.", "Read the signs carefully: $a = 2$, $b = −4$ and $c = −1$.",
      "Calculate the discriminant.[[Δ = (−4)² − 4(2)(−1) = 24]]",
      "Substitute in the formula. Since $√24 = 2√6$, simplify as follows.[[x = {4 ± √24}/4 = {2 ± √6}/2]]"),
    card("Consider the equation[[3x² + 2 = 0]](a) State whether the equation has any real roots.\n(b) Find its complex roots.",
      "No real roots. In complex numbers, $x = ±{i√6}/3$.", "Rearrange to $x² = −2/3$.",
      "A real square cannot be negative. In complex numbers, $i² = −1$, so $x = ±i√{2/3}$.",
      "Write $√{2/3}$ as $√6/3$ to give the roots in simplified exact form."));

  function fraction(n, d) {
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const g = gcd(Math.abs(n), Math.abs(d));
    const numerator = n / g * Math.sign(d), denominator = Math.abs(d) / g;
    return denominator === 1 ? `${numerator}` : `${numerator}/${denominator}`;
  }

  const nature = [[1, 4, 3], [3, -6, 3], [1, 2, 5], [2, 8, 8], [2, -7, 3], [2, 3, 4],
    [4, 0, -1], [9, -6, 1], [-1, 2, -5], [-2, -3, 2], [5, 0, 0], [3, -1, 2],
    [3, 4, 1], [-4, 4, -1], [-2, 4, -3], [1, 0, -8], [16, 8, 1], [4, -3, 7]].map(([a, b, c]) => {
    const d = b * b - 4 * a * c;
    const verdict = d > 0 ? "two distinct real roots" : d === 0 ? "one repeated real root" : "no real roots";
    return card(`Consider the equation[[${quadratic(a, b, c)}]](a) Calculate the discriminant.\n(b) Hence, state the nature of the roots without solving the equation.`,
      `$Δ = ${d}$; ${verdict}.`, `In $ax² + bx + c = 0$, $a = ${a}$, $b = ${b}$ and $c = ${c}$.`,
      `Substitute the coefficients.[[Δ = b² − 4ac = (${b})² − 4(${a})(${c}) = ${d}]]`,
      d > 0 ? "A positive number has a positive square root, so $+√Δ$ and $−√Δ$ give different real answers."
        : d === 0 ? "Since $√0 = 0$, the plus and minus branches give the same real answer."
          : "The square of a real number cannot be negative, so $√Δ$ is not real.");
  });

  const parameters = [];
  for (const n of [2, 3, 4, 5, 6, 7]) {
    parameters.push(
      card(`Consider the equation[[x² + kx + ${n * n} = 0]]Find all real values of $k$ for which the equation has a repeated root.`,
        `$k = ±${2 * n}$.`, `Here $a = 1$, $b = k$ and $c = ${n * n}$, so $Δ = k² − ${4 * n * n}$.`,
        `A repeated root requires $Δ = 0$, so $k² = ${4 * n * n}$.`,
        `Both ${2 * n} and −${2 * n} square to ${4 * n * n}.`),
      card(`Consider the equation[[x² + kx + ${n * n} = 0]]Find the range of values of $k$ for which the equation has no real roots.`,
        `$−${2 * n} < k < ${2 * n}$.`, `No real roots means $Δ < 0$, so $k² − ${4 * n * n} < 0$.`,
        `The distance of $k$ from zero must be less than ${2 * n}. This gives $−${2 * n} < k < ${2 * n}$.`,
        "Do not include either endpoint: there the root is repeated, not absent."),
      card(`Consider the equation[[2x² − ${4 * n}x + k = 0]]Find the range of values of $k$ for which the equation has two distinct real roots.`,
        `$k < ${2 * n * n}$.`, `Compute the discriminant.[[Δ = (−${4 * n})² − 4(2)k = ${16 * n * n} − 8k]]`,
        `Two distinct real roots require $Δ > 0$, so $8k < ${16 * n * n}$.`,
        `Divide by positive 8, keeping the inequality direction: $k < ${2 * n * n}$.`));
  }
  parameters.push(
    card("Consider the equation[[(k − 2)x² + 6x + 3 = 0]]Find the real values of $k$ for which this is a quadratic equation with distinct real roots.",
      "$k < 5$ and $k ≠ 2$.", "First require $k − 2 ≠ 0$, otherwise the equation is linear.",
      "Calculate $Δ = 36 − 12(k − 2) = 60 − 12k$. Require $60 − 12k > 0$, giving $k < 5$.", "Remove $k = 2$ from that range."),
    card("Consider the equation[[x² − 4x + k = 0]]Find the range of values of $k$ for which the equation has at least one real root.",
      "$k ≤ 4$.", "At least one real root includes both a repeated root and two distinct roots.",
      "Use $Δ = 16 − 4k ≥ 0$. Reorder to $4k ≤ 16$ and divide by 4.", "Keep $k = 4$ because $x² − 4x + 4 = (x − 2)²$."));

  const relations = [[2, -7, 3], [3, 5, -2], [4, -11, 6], [1, 7, 10], [2, 1, -6],
    [3, -10, 3], [5, 2, -3], [2, -8, 5], [4, 3, -1]].flatMap(([a, b, c]) => {
    const sum = fraction(-b, a), product = fraction(c, a);
    const squareSum = fraction(b * b - 2 * a * c, a * a);
    return [
      card(`Let $α$ and $β$ be the roots of[[${quadratic(a, b, c)}]]Without solving the equation, find\n(a) $α + β$,\n(b) $αβ$.`,
        `(a) $α + β = ${sum}$\n(b) $αβ = ${product}$`, `Compare with $ax² + bx + c = 0$: $a = ${a}$, $b = ${b}$, $c = ${c}$.`,
        `The sum is $−b/a = {${-b}}/${a}$; the product is $c/a = {${c}}/${a}$.`),
      card(`Let $α$ and $β$ be the roots of[[${quadratic(a, b, c)}]]Find $α² + β²$ without solving the equation.`,
        `$α² + β² = ${squareSum}$.`, `Get the sum $S = −b/a = ${sum}$ and product $P = c/a = ${product}$.`,
        `Since $(α + β)² = α² + 2αβ + β²$, subtract $2P$ from $S²$.`,
        `Substitute the values.[[(${sum})² − 2(${product}) = ${squareSum}]]`)
    ];
  });
  relations.push(
    card("Let $α$ and $β$ be the roots of[[3x² − 8x + 2 = 0]]Without solving the equation, find the value of[[1/α + 1/β]]",
      "$4$", "Vieta gives $S = α + β = 8/3$ and $P = αβ = 2/3$. Neither root is zero.",
      "Use a common denominator.[[1/α + 1/β = {α + β}/{αβ} = {8/3}/{2/3} = 4]]"),
    card("Let $α$ and $β$ be the roots of[[2x² + 5x − 3 = 0]]Find $(α − β)²$.",
      "$49/4$", "$S = −5/2$ and $P = −3/2$.", "Expand $(α − β)²$ to get $S² − 4P$.",
      "Substitute the values.[[25/4 − 4(−3/2) = 25/4 + 24/4 = 49/4]]"),
    card("Let $α$ and $β$ be the roots of[[x² + 2x − 5 = 0]]Find $α³ + β³$.",
      "$−38$", "$S = −2$ and $P = −5$.", "Expand $(α + β)³$ to see that $α³ + β³ = S³ − 3PS$.",
      "Substitute the values.[[(−2)³ − 3(−5)(−2) = −8 − 30 = −38]]"),
    card("The sum of the roots of[[2x² + kx − 6 = 0]]is 5.\n(a) Find $k$.\n(b) Find the product of the roots.",
      "(a) $k = −10$\n(b) The product is $−3$.", "By Vieta, $−k/2 = 5$, so $k = −10$.",
      "Use $c/a$ to find the product: $−6/2 = −3$."));

  const transformed = [[3, 1, 2], [-5, 3, -1], [4, -7, 1], [6, 4, 3], [-3, -8, 2],
    [1, -4, -2]].flatMap(([s, p, k]) => {
    const original = quadratic(1, -s, p);
    return [
      card(`Let $α$ and $β$ be the roots of[[${original}]]Form a monic quadratic equation whose roots are $α${signed(k)}$ and $β${signed(k)}$.`,
        `$${quadratic(1, -s - 2 * k, p + k * s + k * k)}$`,
        `The original sum is $S = ${s}$ and the product is $P = ${p}$.`,
        `The new sum is $S + 2(${k}) = ${s + 2 * k}$.`,
        `The new product is given by[[(α${signed(k)})(β${signed(k)}) = P + (${k})S + (${k})² = ${p + k * s + k * k}]]`,
        "Use $x² − Sx + P = 0$ with the new sum and product."),
      card(`Let $α$ and $β$ be the roots of[[${original}]]Form a quadratic equation with integer coefficients whose roots are $1/α$ and $1/β$.`,
        `$${quadratic(p < 0 ? -p : p, p < 0 ? s : -s, p < 0 ? -1 : 1)}$`,
        `$S = ${s}$ and $P = ${p}$. Since $P ≠ 0$, both reciprocals exist.`,
        "The new sum is ${α + β}/{αβ} = S/P$; the new product is $1/P$.",
        `Substitute these values.[[x² − (S/P)x + 1/P = 0]]Multiply by $P$${p < 0 ? " and change all signs for a positive leading coefficient" : ""}.`),
      card(`Let $α$ and $β$ be the roots of[[${original}]]Form a monic quadratic equation whose roots are $α²$ and $β²$.`,
        `$${quadratic(1, 2 * p - s * s, p * p)}$`,
        `The original sum and product are $S = ${s}$ and $P = ${p}$.`,
        `The sum of the squares is $S² − 2P = ${s * s - 2 * p}$. Their product is $P² = ${p * p}$.`,
        "Use $x² − Sx + P = 0$ with the new sum and product.")
    ];
  });
  transformed.push(
    card("The roots of a monic quadratic equation are $3 + √2$ and $3 − √2$. Form the equation.",
      "$x² − 6x + 7 = 0$", "Add the roots: the square-root terms cancel, giving 6.",
      "Multiply the roots.[[(3 + √2)(3 − √2) = 3² − (√2)² = 7]]",
      "Substitute the sum and product into $x² − Sx + P = 0$."),
    card("Let $α$ and $β$ be the roots of[[x² − 4x − 2 = 0]]Form a monic quadratic equation whose roots are $2α$ and $2β$.",
      "$x² − 8x − 8 = 0$", "The old sum is 4 and the old product is $−2$.",
      "Doubling both roots doubles their sum to 8, but quadruples their product to −8.",
      "Use $x² − 8x − 8 = 0$."));

  const mixed = [[3, 8], [4, 9], [2, 11], [5, 12], [6, 13], [7, 9]].map(([r, s]) =>
    card(`A rectangle has a perimeter of ${2 * (r + s)} cm and an area of ${r * s} cm².\n\n(a) Find the lengths of its sides.\n(b) Explain why interchanging the two lengths does not give a different rectangle.`,
      `(a) ${r} cm and ${s} cm.\n(b) Swapping them only changes which side is called the length.`,
      `Let the sides be $x$ and $${r + s} − x$: their sum is half the perimeter.`,
      `The area gives $x(${r + s} − x) = ${r * s}$. Rearrange to obtain[[${quadratic(1, -r - s, r * s)}]]`,
      `Factor as $${factor(r)}${factor(s)} = 0$. Each root gives the other root for the other side.`));
  for (const [a, h] of [[1, 3], [2, 5], [3, 2], [4, -3], [2, -4], [3, 4]]) {
    mixed.push(card(`Consider the graph[[y = ${quadratic(a, -2 * a * h, 0).replace(" = 0", "")} + k]](a) Find the value of $k$ for which the graph touches the $x$-axis.\n(b) Find the coordinates of the point of contact.`,
      `(a) $k = ${a * h * h}$\n(b) $(${h}, 0)$`,
      "At an $x$-intercept, $y = 0$. Touching without crossing means the quadratic has a repeated root.",
      `Set the discriminant to zero.[[Δ = (${-2 * a * h})² − 4(${a})k = 0]]This gives $k = ${a * h * h}$.`,
      `The repeated root is $−b/{2a} = ${h}$, so the $y$-coordinate is 0.`));
  }
  mixed.push(
    card("Let $α$ and $β$ be the roots of[[x² − (k + 2)x + 2k = 0]]Given that $α² + β² = 29$, find all possible values of $k$.",
      "$k = ±5$.", "Vieta gives $S = k + 2$ and $P = 2k$.",
      "Express the sum of the squares in terms of $k$.[[α² + β² = S² − 2P = (k + 2)² − 4k = k² + 4]]",
      "Set $k² + 4 = 29$. Both values work: the discriminant is $(k − 2)²$, positive at both."),
    card("It is given that 2 is a root of[[2x² + kx − 12 = 0]](a) Find $k$.\n(b) Find the other root.",
      "(a) $k = 2$\n(b) The other root is $−3$.", "Substitute $x = 2$ to get $8 + 2k − 12 = 0$, so $k = 2$.",
      "The product of the roots is $c/a = −6$. Divide $−6$ by the known root 2 to get $−3$."),
    card("The roots of[[x² − 8x + k = 0]]differ by 2. Find the value of $k$ and the two roots.",
      "$k = 15$; the roots are 3 and 5.", "The sum is 8, so the two roots average 4.",
      "They are 2 apart, so one is 1 below 4 and the other 1 above 4.",
      "The product is $3 × 5 = 15$, which equals $k$."),
    card("Consider the equation[[x² + (k − 1)x + k = 0]]Can it have two positive real roots when $k = 2$? Explain your answer.",
      "No. There are no real roots.", "Substitute $k = 2$ to obtain $x² + x + 2 = 0$.",
      "Compute $Δ = 1 − 8 = −7$. Check whether roots exist before trying to classify their signs."),
    card("Consider the equation[[6/{x − 1} + 2/x = 4]](a) State the values of $x$ for which the equation is undefined.\n(b) Solve the equation, giving your answers in exact form.",
      "(a) $x = 0$ and $x = 1$ are excluded.\n(b) $x = {3 ± √7}/2$.",
      "The denominators cannot be zero, so $x ≠ 0$ and $x ≠ 1$.",
      "Multiply by $x(x − 1)$ to obtain $6x + 2(x − 1) = 4x(x − 1)$. Simplify to $2x² − 6x + 1 = 0$.",
      "Apply the quadratic formula.[[x = {6 ± √28}/4 = {3 ± √7}/2]]Neither value is excluded."),
    card("Consider the equation[[x² − 5x + k = 0]]Find the range of values of $k$ for which the equation has two distinct positive roots.",
      "$0 < k < 25/4$.", "Two distinct real roots require $Δ = 25 − 4k > 0$, so $k < 25/4$.",
      "The sum is 5, which is positive. Both roots must have the same sign for both to be positive, so require product $k > 0$.",
      "Combine both restrictions. $k = 0$ gives a zero root and $k = 25/4$ gives equal roots."),
    card("One root of[[x² − 9x + k = 0]]is twice the other. Find the value of $k$ and the two roots.",
      "$k = 18$; the roots are 3 and 6.", "Let the roots be $r$ and $2r$. Their sum is $r + 2r = 9$.",
      "So $r = 3$ and $2r = 6$. The product $3 × 6 = 18$ equals $k$."),
    card("A student claims that[[x² − 4x + 8 = 0]]has two real roots because the sum of its roots is 4 and their product is 8. Is the student's claim correct? Explain.",
      "No. $Δ = −16$, so there are no real roots.",
      "The sum and product identities apply to roots, but do not say those roots are real.",
      "Compute $Δ = (−4)² − 4(1)(8) = −16$. A negative $Δ$ rules out real roots."),
    card("Suppose that[[x² − 6x + k = 0]]has two real roots $α$ and $β$ such that $αβ = 2(α + β)$. Find $k$ or explain why no such value exists.",
      "Impossible over the real numbers.", "The sum is 6, so the condition demands $k = αβ = 12$.",
      "At $k = 12$ the discriminant is $36 − 48 = −12$. The proposed roots are not real."),
    card("A rectangle has a perimeter of 24 cm. Can its area be 40 cm²? Justify your answer using a quadratic equation.",
      "No.", "Its sides would be $x$ and $12 − x$. An area of 40 would require[[x² − 12x + 40 = 0]]",
      "$Δ = 144 − 160 = −16$. There is no real side length that satisfies both conditions."));

  return [
    area("basics", "1. Quadratic basics and solving",
      "An equation is like a balanced scale: do the same thing to both sides. A quadratic has an $x²$ term. Arrange it as $ax² + bx + c = 0$, with $a ≠ 0$. A root is a value of $x$ that makes the equation true. Factor if you can; otherwise use the quadratic formula.[[x = {−b ± √{b² − 4ac}}/{2a}]]The $±$ means try both signs.",
      "For $x² − 5x + 6 = 0$, find two numbers that add to $−5$ and multiply to 6: $−2$ and $−3$. So $(x − 2)(x − 3) = 0$. One factor must be zero, giving $x = 2$ or $x = 3$.", foundations),
    area("nature", "2. Discriminant and types of roots",
      "For a quadratic equation with real coefficients and $a ≠ 0$, the sign of the discriminant $Δ = b² − 4ac$ tells you what kind of roots to expect. Positive means two distinct real roots; zero means one repeated real root; negative means no real roots. This works because $Δ$ is under the square root in the quadratic formula. If complex answers are requested, use $i² = −1$ to handle a negative discriminant.",
      "For $x² + 4x + 4 = 0$, $Δ = 4² − 4 × 1 × 4 = 0$. The plus and minus cases match, so $x = −2$ is a repeated root.", nature),
    area("parameters", "3. Unknown coefficients and ranges",
      "Sometimes a letter such as $k$ stands for a number we have not chosen yet. Write $Δ$ using that letter, then use $Δ > 0$, $Δ = 0$ or $Δ < 0$ for the type of roots asked for. At least one real root means $Δ ≥ 0$. If $k$ also affects the $x²$ coefficient, check that coefficient is not zero.",
      "For $x² + 4x + k = 0$ to have two distinct real roots, require $16 − 4k > 0$. Add $4k$ to both sides: $16 > 4k$, so $k < 4$. At $k = 4$ the roots are equal, so we leave it out.", parameters),
    area("relations", "4. Sum and product of roots",
      "You can find what two roots add up to and multiply to without finding the roots. Call them $α$ and $β$. Expanding $a(x − α)(x − β)$ shows $α + β = −b/a$ and $αβ = c/a$. Keep the signs, and remember to divide by $a$. For squares, expand $(α + β)²$ and subtract $2αβ$.",
      "For $2x² − 7x + 3 = 0$, the sum is $7/2$ and the product is $3/2$. Then[[α² + β² = (7/2)² − 2(3/2) = 37/4]]", relations),
    area("transformed", "5. Build equations from new roots",
      "To build a quadratic, first find the sum $S$ and product $P$ of the roots you want. Then use $x² − Sx + P = 0$. This is monic, meaning the $x²$ coefficient is 1. You can multiply the whole equation to clear fractions without changing its roots. For reciprocals, check that neither root is zero.",
      "If the new roots are 4 and $−1$, the sum is 3 and the product is $−4$, so the equation is $x² − 3x − 4 = 0$. Expanding $(x − 4)(x + 1)$ checks it.", transformed),
    area("applications", "6. Mixed exam applications",
      "Read what the question wants before picking a method. In a word problem, name the unknown and write an equation. On a graph, x-intercepts are roots; touching the x-axis means a repeated root. When combining clues, check the discriminant, the signs of the roots, and whether your answers are allowed in the original problem.",
      "A rectangle has perimeter 18 cm and area 20 cm². If one side is $x$, the other is $9 − x$. Then $x(9 − x) = 20$, so $(x − 4)(x − 5) = 0$. The sides are 4 cm and 5 cm.", mixed)
  ];
  for (const item of areas) {
    if (!item.titleZh.trim() || !item.lessonZh.trim() || !item.exampleZh.trim()) {
      throw new Error(`Missing Chinese area translation: ${item.id}`);
    }
    for (const question of item.cards) {
      if (!question.questionZh.trim() || !question.answerZh.trim() || question.stepsZh.length !== question.steps.length ||
          question.stepsZh.some((step) => !step.trim())) {
        throw new Error(`Missing Chinese card translation: ${item.id}`);
      }
    }
  }
  return areas;
})();
