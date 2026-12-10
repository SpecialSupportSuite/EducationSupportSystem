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
	document.querySelectorAll('form').forEach(function(form) {
		form.reset()
	})
	document.cookie = `langMode=;expires=${new Date(0).toUTCString()};path=/EducationSupportSystem/Tests/Language/`
	location.href='../'
})

let m0 = null; let f0 = null; let m1 = null; let f1 = null; let imgDir = null
if (document.cookie.match(new RegExp('(^| )langMode=([^;]+)'))[2] == 'heShe') {
	m0 = 'مذكر'
	f0 = 'مونث'
	m1 = 'هذا'
	f1 = 'هذه'
	imgDir = 'HeShe'}
else {
	m0 = 'مثنى مذكر'
	f0 = 'مثنى مونث'
	m1 = 'هذان'
	f1 = 'هاتان'
	imgDir = 'Double'}

if (getCookie('questions') === null) {
	deleteCookies()
	setCookie('questions', '0')
	setCookie('correct', '0')
	setCookie('usedNames', JSON.stringify([]))
	setCookie('log', '[]')
	setCookie('startDate', Date.now())
} else if (getCookie('answer') !== null) {
	const q = getCookie('question')
	const a = JSON.parse(getCookie('answer'))
	const l = JSON.parse(getCookie('log'))
	if (a.length === 1) {
		if ((q[0] === 'M' && a[0] !== m0) || (q[0] === 'F' && a[0] !== f0)) {
			l.push(`🔴 ${q.slice(2, q.indexOf('.'))}: ${a[0]}`)
			setCookie('log', JSON.stringify(l))
			setCookie('questions', parseInt(getCookie('questions')) + 1)
			setCookie('question', '', new Date(0))
			setCookie('answer', '', new Date(0))
			if (q[0] === 'M') {alert(`غلط!
الاجابة هى: ${m0}`)
			} else {alert(`غلط!
الاجابة هى: ${f0}`)
			}
		}
	} else {
		setCookie('questions', parseInt(getCookie('questions'))+1)
		if ((q[0] === 'M' && a[1] === m1) || (q[0] === 'F' && a[1] === f1)) {
			l.push(`🟢 ${q.slice(2, q.indexOf('.'))}: \u2067${a[0]}\u2069, \u2067${a[1]}\u2069`)
			setCookie('correct', parseInt(getCookie('correct'))+1)
		} else {
			l.push(`🔴 ${q.slice(2, q.indexOf('.'))}: \u2067${a[0]}\u2069, \u2067${a[1]}\u2069`)
			if (q[0] === 'M') {alert(`غلط!
الاجابة هى: ${m1}`)
			} else {alert(`غلط!
الاجابة هى: ${f1}`)
			}
		}
		setCookie('log', JSON.stringify(l))
		setCookie('question', '', new Date(0))
		setCookie('answer', '', new Date(0))
	}
}

let fileNames = []
async function loadFileNames() {
	const response = await fetch('../Images/Images.json');
	const data = await response.json();
	if (imgDir == 'HeShe') {fileNames=data.heShe}
	else {fileNames=data.double}
}
const scoreEl = document.getElementById('score')
scoreEl.innerHTML=`Questions: ${getCookie('questions')}<br>Correct: ${getCookie('correct')}`
let el = document.getElementById('questionForm')

loadFileNames().then(() => {
	let name=''
	if (getCookie('answer') === null) {
		if (getCookie('question') === null) {
			name = fileNames[Math.floor(Math.random() * fileNames.length)]
			let usedNames=JSON.parse(getCookie('usedNames'))
			if (usedNames.length === fileNames.length) {
				usedNames.splice(0, usedNames.length-1);
				while (usedNames.includes(name)) {name = fileNames[Math.floor(Math.random() * fileNames.length)]}
				usedNames = []
			} else {while (usedNames.includes(name)) {name = fileNames[Math.floor(Math.random() * fileNames.length)]}}
			setCookie('question', `${name}`)
			usedNames.push(name)
			setCookie('usedNames', JSON.stringify(usedNames))
		} else {name = getCookie('question')}
		if (Math.floor(Math.random() * 2) === 0) {
			document.getElementById('typeOptions').innerHTML=`
			<button>${m0}</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;او&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
			<button>${f0}</button><br><br>
			<img src='../Images/${imgDir}/${name}' style='width: 100%; max-height: 600px; object-fit: contain;'>
			`
		} else {
			document.getElementById('typeOptions').innerHTML=`
			<button>${f0}</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;او&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
			<button>${m0}</button><br><br>
			<img src='../Images/${imgDir}/${name}' style='width: 100%; max-height: 600px; object-fit: contain;'>
			`
		}
		el.querySelector('form').addEventListener('submit', function(e) {
			e.preventDefault()
			let answer=(el.querySelector('input[type=text]').value).trim()
			if (answer) {
				setCookie('answer', JSON.stringify([answer]))
				location.reload()
			} else {alert('عليك أن تكتب')}
		})
		document.addEventListener('keydown', function(e) { if (e.key === 'Enter') {
			e.preventDefault()
			let answer=(el.querySelector('input[type=text]').value).trim()
			if (answer) {
				setCookie('answer', JSON.stringify([answer]))
				location.reload()
			} else {alert('عليك أن تكتب')}
		}})
	} else {
		name= getCookie('question')
		if (Math.floor(Math.random() * 2) === 0) {
			document.getElementById('typeOptions').innerHTML=`
			<button>${m1}</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;او&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
			<button>${f1}</button><br><br>
			<img src='../Images/${imgDir}/${name}' style='width: 100%; max-height: 600px; object-fit: contain;'>
			`
		} else {
			document.getElementById('typeOptions').innerHTML=`
			<button>${f1}</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;او&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
			<button>${m1}</button><br><br>
			<img src='../Images/${imgDir}/${name}' style='width: 100%; max-height: 600px; object-fit: contain;'>
			`
		}
		el.querySelector('form').addEventListener('submit', function(e) {
			e.preventDefault()
			let answer0=(el.querySelector('input[type=text]').value).trim()
			if (answer0) {
				let answer1=JSON.parse(getCookie('answer'))
				answer1.push(answer0)
				setCookie('answer', JSON.stringify(answer1))
				location.reload()
			} else {alert('عليك أن تكتب')}
		})
		document.addEventListener('keydown', function(e) { if (e.key === 'Enter') {
			e.preventDefault()
			let answer0=(el.querySelector('input[type=text]').value).trim()
			if (answer0) {
				let answer1=JSON.parse(getCookie('answer'))
				answer1.push(answer0)
				setCookie('answer', JSON.stringify(answer1))
				location.reload()
			} else {alert('عليك أن تكتب')}
		}})
	}

	el.style.display='block'
	scoreEl.style.display='block'
	document.getElementById('buttons').style.display='block'
	document.getElementById('answer').focus();

	const img = el.querySelector('img')
	if (img.complete) {
		document.querySelectorAll('input[type=submit]').forEach(function(button) { button.disabled = false })
	} else {
		img.addEventListener('load', function() {
			document.querySelectorAll('input[type=submit]').forEach(function(button) { button.disabled = false })
		})
	}
})