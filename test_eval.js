const stringBody = `\\n{\\"baseUrl\\":\\"https://s.w.org/images/core/emoji/17.0.2/72x72/\\",\\"ext\\":\\".png\\",\\"svgUrl\\":\\"https://s.w.org/images/core/emoji/17.0.2/svg/\\",\\"svgExt\\":\\".svg\\",\\"source\\":{\\"concatemoji\\":\\"https://demo.awaikenthemes.com/rankio/wp-includes/js/wp-emoji-release.min.js?ver=7.0\\"}}\\n`;

// If the string contains literal newlines (e.g. from multiline files), we must escape them:
const literal = '"' + stringBody.replace(/\n/g, '\\n').replace(/\r/g, '\\r') + '"';

try {
  const result = new Function('return ' + literal)();
  console.log("Evaluation succeeded!");
  console.log(result);
} catch (e) {
  console.log("Evaluation failed!");
  console.error(e);
}
