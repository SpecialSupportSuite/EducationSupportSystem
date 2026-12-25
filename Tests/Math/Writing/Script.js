const d = {
	'0': 'صفر',
	'1': 'واحد',
	'2': 'اثنان',
	'3': 'ثلاثة',
	'4': 'اربعة',
	'5': 'خمسة',
	'6': 'ستة',
	'7': 'سبعة',
	'8': 'ثمانية',
	'9': 'تسعة',

	'10': 'عشرة',
	'20': 'عشرون',
	'30': 'ثلاثون',
	'40': 'اربعون',
	'50': 'خمسون',
	'60': 'ستون',
	'70': 'سبعون',
	'80': 'ثمانون',
	'90': 'تسعون',

	'100': 'مائة',
	'200': 'مائتان',
	'300': 'ثلاثمائة',
	'400': 'اربعمائة',
	'500': 'خمسمائة',
	'600': 'ستمائة',
	'700': 'سبعمائة',
	'800': 'ثمانمائة',
	'900': 'تسعمائة'
}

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
	setCookie('usedNums', JSON.stringify([]))
	setCookie('log', '[]')
	setCookie('startDate', Date.now())
} else if (getCookie('answer') !== null) {
	setCookie('questions', parseInt(getCookie('questions'))+1)
	const q = getCookie('question')
	const a = getCookie('answer')
	const l = JSON.parse(getCookie('log'))
	if (a === d[q])
	{
		l.push(`🟢 ${q} = ${a}`)
		setCookie('correct', parseInt(getCookie('correct'))+1)
	}
	else {
		l.push(`🔴 ${q} = ${a}`)
		alert(`غلط!
الاجابة هى: ${d[getCookie('question')]}`)
	}
	setCookie('log', JSON.stringify(l))
	setCookie('question', '', new Date(0))
	setCookie('answer', '', new Date(0))
}

const scoreEl = document.getElementById('score')
scoreEl.innerHTML=`Questions: ${getCookie('questions')}<br>Correct: ${getCookie('correct')}`
scoreEl.style.display='block'
document.getElementById('buttons').style.display='block'
let nums = Object.keys(d);
let el=document.getElementById('questionForm')
el.style.display='block'

if (getCookie('question') === null) {
	let num = Math.floor(Math.random()*4)+1
	if (num === 1) {num =Math.floor(Math.random()*10)}
	else if (num === 3) {num =Math.floor(Math.random()*9)+10}
	else {num =Math.floor(Math.random()*9)+19}
	let usedNums = JSON.parse(getCookie('usedNums'))
	if (usedNums.length === nums.length) {
		usedNums.splice(0, usedNums.length-1);
		while (usedNums.includes(num)) {
			let num = Math.floor(Math.random()*4)+1
			if (num === 1) {num =Math.floor(Math.random()*10)}
			else if (num === 3) {num =Math.floor(Math.random()*9)+10}
			else {num =Math.floor(Math.random()*9)+19}
		}
		usedNums = []
	} else if (usedNums.length != 0) {
		while (usedNums.includes(num)) {
			let num = Math.floor(Math.random()*4)+1
			if (num === 1) {num =Math.floor(Math.random()*10)}
			else if (num === 3) {num =Math.floor(Math.random()*9)+10}
			else {num =Math.floor(Math.random()*9)+19}
		}
	}
	setCookie('question', `${nums[num]}`)
	usedNums.push(num)
	setCookie('usedNums', JSON.stringify(usedNums))
}
document.getElementById('question').textContent=`${getCookie('question')}`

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