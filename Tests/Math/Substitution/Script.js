function getCookie(name) {
	const cookie=document.cookie.match(new RegExp('(^| )' + name + '=([^;]*)'))
	return cookie ? cookie[2]: null;
}
function setCookie(name, value='', expires=new Date(Date.now() + 31536000000)) {
	document.cookie=`${name}=${value}; expires=${expires.toUTCString()}; path=${window.location.pathname}`
}
function deleteCookies() {
	if (!document.cookie) return
	document.cookie.split('; ').forEach(function(cookie) {
		setCookie(cookie.split('=')[0], '', new Date(0))
	});
}

document.getElementById('pasteLog').addEventListener('click', async function() {
	let text = `Date: ${new Date().toLocaleDateString('en-GB')}

Duration: ${((Date.now()-parseInt(getCookie('startDate')))/60000).toFixed(1)} minutes

Questions Solved: ${parseInt(getCookie('questions'))}

Correct Answers: ${parseInt(getCookie('correct'))}

Score: ${(parseInt(getCookie('correct'))/parseInt(getCookie('questions'))*100).toFixed(2)}%

Full Answers:`
	const logs = JSON.parse(getCookie('log'))
	if (logs.length != 0) {
		logs.forEach(log => {text += '\n\n    ' + log});
		text += '\n------------------------------'
		await navigator.clipboard.writeText(text);
		alert("The Logs Have Been Successfully Copied");
	} else {alert("You Haven't Answered Any Questions Yet")}
})

document.getElementById('reset').addEventListener('click', function() {
	deleteCookies()
	document.querySelectorAll('form').forEach(function(form) {form.reset()})
	location.href='../'
})

if (getCookie('questions') === null) {
	deleteCookies()
	setCookie('questions', 0)
	setCookie('correct', 0)
	setCookie('log', '[]')
	setCookie('startDate', Date.now())
} else if (getCookie('answer') !== null) {
	setCookie('questions', parseInt(getCookie('questions'))+1)
	const q = JSON.parse(getCookie('question'))
	const a = parseInt(getCookie('answer'))
	const l = JSON.parse(getCookie('log'))
	if (a === q[0])
	{
		l.push(`🟢 ${q[0]} × ${q[1]} = ${q[1]} × ${a}`)
		setCookie('correct', parseInt(getCookie('correct'))+1)
	}
	else {
		l.push(`🔴 ${q[0]} × ${q[1]} = ${q[1]} × ${a}`)
		alert(`غلط!
الاجابة هى: ${q[0]} × ${q[1]} = ${q[1]} × ${q[0]}`)
	}
	setCookie('log', JSON.stringify(l))
	setCookie('question', '', new Date(0))
	setCookie('answer', '', new Date(0))
}

const scoreEl = document.getElementById('score')
scoreEl.innerHTML=`Questions: ${getCookie('questions')}<br>Correct: ${getCookie('correct')}`
scoreEl.style.display='block'
document.getElementById('buttons').style.display='block'
let el=document.getElementById('questionForm')
el.style.display='block'

let num0 = 0
let num1 = 0
if (getCookie('question') === null) {
	num0 = Math.floor(Math.random() * 9) + 1
	num1 = Math.floor(Math.random() * 9) + 1
	while (num1 === num0) {num1 = Math.floor(Math.random() * 9) + 1}
	setCookie('question', JSON.stringify([num0, num1]))
} else {
	num0 = JSON.parse(getCookie('question'))[0]
	num1 = JSON.parse(getCookie('question'))[1]
}
document.getElementById('question').innerHTML=`${num0} × ${num1}<br>=<br>${num1} × ?`

el.querySelector('form').addEventListener('submit', function(e) {
	e.preventDefault()
	let answer=(el.querySelector('input[type=text]').value).trim()
	if (answer) {
		setCookie('answer', answer)
		location.reload()
	} else {alert('عليك أن تكتب')}
})
document.addEventListener('keydown', function(e) {
	if (e.key === 'Enter') {
		e.preventDefault()
		let answer=(el.querySelector('input[type=text]').value).trim()
		if (answer) {
			setCookie('answer', answer)
			location.reload()
		} else {alert('عليك أن تكتب')}
	}
})

document.getElementById('answer').focus();
window.addEventListener('load', function() {
	document.querySelectorAll('input[type=submit]').forEach(function(button) {button.disabled=false;});
});