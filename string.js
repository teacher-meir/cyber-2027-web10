// string.js - ההדגמות מהמצגת של שיעור 3

// #region יצירת מחרוזות
let x = 10;
const str1 = "Java"; // ""
const str2 = 'Script' + x + 10; // 'Script1010'
const str3 = `Java
Script ${x * 20}`; // ``
const str4 = new String("Java"); // בנאי - לא להשתמש
console.log(str3);
console.log(typeof str1, typeof str4); // string object
// #endregion

console.log('==================================');

// #region מחרוזת היא רצף של תווים
const word = "banana";
console.log(word.length); // 6
console.log(word[5]); // a
console.log(word.charAt(0)); // b, רק חיובי
console.log(word.at(-1)); // a, גם שלילי החל מהסוף
console.log("אבג".charCodeAt(0));// 1488, מקבלת מחרוזת ומחזירה קוד האסקי של התו לפי האינדקס
console.log(String.fromCharCode(98)); // מקבל קוד ומחזיר תו, b
console.log(String.fromCharCode(1488)); // א
// #endregion

console.log('==================================');

// #region מחרוזות לא משתנות
let str = "JavaScript";
str[2] = "x"; // לא מתעדכן, אבל לא יוצר שגיאה
console.log(str); // JavaScript
console.log(str.toUpperCase()); // מחרוזת חדשה עם אותיות גדולות
console.log(str); // JavaScript
str = str.toUpperCase(); // השמה תעדכן את המחרוזת
console.log(str); // JAVASCRIPT
// #endregion

console.log('='.repeat(20));

// #region שינוי צורה
const flowerA = "🌸", flowerB = "🌷";
console.log(flowerA + flowerB); // "🌸🌷"
console.log(`${flowerA} + ${flowerB}`); // "🌸 + 🌷"
console.log(flowerA.concat(flowerB)); // שרשור - "🌸🌷"
console.log("  📚 books  ".trim()); // "📚 books" - מוחק רווחים מובילים בהתחלה ובסוף
console.log("Hi".toUpperCase(), "Hi".toLowerCase()); // HI hi
console.log("🌸-🌷-🌻".replace("-", " ")); // "🌸 🌷-🌻"
console.log("🌸-🌷-🌻".replaceAll("-", " ")); // "🌸 🌷 🌻"
console.log("⭐🌙".repeat(3)); // "⭐🌙⭐🌙⭐🌙"
console.log("_ ".repeat(str.length)); // '_ _ _ _ _ '

const hour = 7;
// מגדיל את המחרוזת שתהיה מינימום באורך 2
console.log(String(hour).padStart(2, "0")); // "07"
console.log(String(hour).padEnd(2, "0")); // "70"
console.log("123".padEnd(2, "0")); // "123"
// #endregion

console.log('==================================');

// #region חיפוש בטקסט
const searchText = "JavaScript";
console.log(searchText.indexOf("Script")); // 4, אינדקס התחלה של המחרוזת
console.log(searchText.indexOf("a")); // 1
console.log(searchText.indexOf("a", 2)); // 3, מתחיל לחפש מאינדקס 2
console.log(searchText.lastIndexOf("a")); // 3, מחפש מהסוף אבל האינדקס ממוספר מהתחלה
console.log(searchText.indexOf("x")); // -1
console.log(searchText.includes("Java")); // true
console.log(searchText.includes("java")); // false
console.log(searchText.toLowerCase().includes("JaVa".toLowerCase())); // true
console.log(searchText.startsWith("Java")); // true
console.log(searchText.endsWith("pt")); // true
console.log(searchText.includes("a", 4)); // false, גם מקבל אינדקס התחלה
console.log("🏠🌳🌻".includes("🌳")); // true
// #endregion

console.log('==================================');

// #region חיתוך
const cutText = "JavaScript";
// אם לא שולחים פרמטר שני - עד הסוף
console.log(cutText.slice(2, 7)); // "vaScr"
console.log(cutText.substring(2, 7)); // "vaScr"
console.log(cutText.slice(-6)); // שלילי=מהסוף, "Script"
console.log(cutText.substring(-6)); // שלילי=אפס, "JavaScript"
// #endregion

console.log('==================================');

// #region split ו-join
console.log("📚❤️*🎒**📏".split("*")); // ["📚❤️","🎒","","📏"]
console.log("📚,🎒,📏".split(",").join("-")); // "📚-🎒-📏"
console.log("JavaScript".split("")); // ['J', 'a', 'v', 'a', 'S', 'c', 'r', 'i', 'p', 't']

const sentence = "This is a new String";
console.log(sentence.split(" ").length); // 5, כמה מילים
console.log(sentence.split(" ")[0]); // "This", מילה ראשונה
// #endregion

console.log('==================================');

// #region for...of על מחרוזת
const flowers = "🌸🌷🌻";
console.log(flowers.length); // 6, כל אייקון הוא כמו 2 תווים

// for אם יודעים שהמחרוזת מכילה אייקונים, אסור לעבור עם
// כי הוא מדפיס חצאי אייקונים
for (let i = 0; i < flowers.length; i++) {
  // const f = flowers[i];
  console.log(flowers[i]);
}

let list = '<ul>';
for (const f of flowers) {
  // f תו אחד מהמחרוזת לפי הסדר
  // לא ניתן לשנות תו מתוך המחרוזת - const
  console.log(f);
  list += `<li>${f}</li>`;
}
list += '</ul>';

console.log(list);

// הופך לתגיות בדף
document.body.innerHTML += list;
// #endregion

console.log('==================================');

// #region TODO: כפתורי אותיות
// - בדף יופיע כפתור לכל אות בעברית, מ-א עד ת
// - לחיצה על כפתור תציג כמה פעמים האות מופיעה במילה "שלום לכולם"
// - הכפתורים ייבנו בלולאה, ולא יוקלדו ביד
// כלים: לולאה · charCodeAt · String.fromCharCode · פונקציה מתוך onclick · innerHTML

/**
 * מציגה (alert) כמה פעמים האות שנשלחה מופיעה במילה "שלום לכולם".
 * @param {string} letter האות לספירה
 */
function countLetter(word, letter) {
  let count = 0;
  for (const ch of word) {
    if (ch === letter) {
      count++;
    }
  }
  alert(count)
}

function renderButtons() {
  let btns = '';
  for (let i = 'א'.charCodeAt(0); i <= 'ת'.charCodeAt(0); i++) {
    const letter = String.fromCharCode(i);
    const btn = `<button onclick="countLetter('שלום לכולם', '${letter}')">${letter}</button>`;
    btns += btn;
  }
  document.body.innerHTML += btns;
}

renderButtons();
// #endregion
