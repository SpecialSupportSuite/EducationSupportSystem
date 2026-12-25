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
	let q = JSON.parse(getCookie('question'))
	if (q[1] == '×') { 
		let multiplyNum0=parseInt(getCookie('multiplyNum0'))
		let multiplyNum1=parseInt(getCookie('multiplyNum1'))
		if (multiplyNum1 < 10) {multiplyNum1+=1}
		else {
			multiplyNum1=0
			if (multiplyNum0 < getCookie('multiplyEnd')) {multiplyNum0 += 1}
			else {multiplyNum0=getCookie('multiplyBegin')}
		}
		setCookie('multiplyNum0', multiplyNum0)
		setCookie('multiplyNum1', multiplyNum1)
		q[1] = '*'
	} else {setCookie('previousQuestion', getCookie('question'))}
	q = q[0]+q[1]+q[2]
	const a = getCookie('answer')
	const l = JSON.parse(getCookie('log'))
	if (a == eval(q))
	{
		l.push(`🟢 ${q} = ${a}`)
		setCookie('correct', parseInt(getCookie('correct'))+1)
	}
	else {
		l.push(`🔴 ${q} = ${a}`)
		alert(`غلط!
الاجابة هى: ${eval(q)} = ${q}`)
	}
	setCookie('log', JSON.stringify(l))
	setCookie('question', '', new Date(0))
	setCookie('answer', '', new Date(0))
}

const scoreEl = document.getElementById('score')
scoreEl.innerHTML=`Questions: ${getCookie('questions')}<br>Correct: ${getCookie('correct')}`
scoreEl.style.display='block'
document.getElementById('buttons').style.display='block'
let el=''
const answerEl = document.getElementById('answer')

if (getCookie('display') === null) {
	el=document.getElementById('chooseDisplay')
	el.style.display='block'
	el.querySelector('form').addEventListener('submit', function(e) {
		e.preventDefault()
		let display=el.querySelector('select[name=display]').value
		setCookie('display', display)
		location.reload()
	})
	document.addEventListener('keydown', function(e) {
		if (e.key === 'Enter') {
			e.preventDefault()
			let display=el.querySelector('select[name=display]').value
			setCookie('display', display)
			location.reload()
		} 
	})
} else{
	if (getCookie('OPs') === null) {
		el=document.getElementById('chooseOP')
		el.style.display='block'
		el.querySelector('form').addEventListener('submit', function(e) {
			e.preventDefault()
			let checked=el.querySelectorAll('input[type=checkbox]:checked')
			let selectedOPs=[]
			checked.forEach(function(checkbox) {
				selectedOPs.push(checkbox.value)
			})
			if (selectedOPs.length === 0) {
				alert('عليك أن تختار')
				return
			}
			setCookie('OPs', JSON.stringify(selectedOPs))
			location.reload()
		})
		document.addEventListener('keydown', function(e) {
			if (e.key === 'Enter') {
				e.preventDefault()
				let checked=el.querySelectorAll('input[type=checkbox]:checked')
				let selectedOPs=[]
				checked.forEach(function(checkbox) {
					selectedOPs.push(checkbox.value)
				})
				if (selectedOPs.length === 0) {
					alert('عليك أن تختار')
					return
				}
				setCookie('OPs', JSON.stringify(selectedOPs))
				location.reload()
			}
		})
	} else {
		if (JSON.parse(getCookie('OPs')).includes('×') && getCookie('multiplyBegin') === null) {
			el=document.getElementById('setMultiplication')
			el.style.display='block'
			el.querySelector('form').addEventListener('submit', function(e) {
				e.preventDefault()
				let multiplyBegin=el.querySelector('select[name=multiplyBegin]').value
				setCookie('multiplyBegin', multiplyBegin)
				setCookie('multiplyEnd', el.querySelector('select[name=multiplyEnd]').value)
				setCookie('multiplyNum0', multiplyBegin)
				setCookie('multiplyNum1', '0')
				location.reload()
			})
			document.addEventListener('keydown', function(e) {
				if (e.key === 'Enter') {
					e.preventDefault()
					let multiplyBegin=el.querySelector('select[name=multiplyBegin]').value
					setCookie('multiplyBegin', multiplyBegin)
					setCookie('multiplyEnd', el.querySelector('select[name=multiplyEnd]').value)
					setCookie('multiplyNum0', multiplyBegin)
					setCookie('multiplyNum1', '0')
					location.reload()
				}
			})
		} else {
			el=document.getElementById('questionForm')
			let q = []
			if (getCookie('question') === null) {
				let OP=''
				let num0=[]
				let num1=[]
				OP=JSON.parse(getCookie('OPs'))[Math.floor(Math.random() * JSON.parse(getCookie('OPs')).length)]
				if (OP === '+') {
					let l = Math.floor(Math.random() * 3) + 1
					num0 = Array.from({length: l}, (_, i) => l > 1 && i === 0 ? Math.floor(Math.random()*8)+1 : Math.floor(Math.random()*10));
					num0.forEach((num, i) => l > 1 && i === 0 ? num1.push(Math.floor(Math.random()*(9-num))+1) : num1.push(Math.floor(Math.random()*(10-num))));
					num0 = num0.join('')
					num1 = num1.join('')
					while (JSON.parse(getCookie('previousQuestion')) == [num0, OP, num1]) {
						let l = Math.floor(Math.random() * 3) + 1
						num0 = Array.from({length: l}, (_, i) => l > 1 && i === 0 ? Math.floor(Math.random()*8)+1 : Math.floor(Math.random()*10));
						num0.forEach((num, i) => l > 1 && i === 0 ? num1.push(Math.floor(Math.random()*(9-num))+1) : num1.push(Math.floor(Math.random()*(10-num))));
						num0 = num0.join('')
						num1 = num1.join('')
					}
				} else if (OP === '-') {
					let l = Math.floor(Math.random() * 3) + 1
					num0 = Array.from({length: l}, (_, i) => l > 1 && i === 0 ? Math.floor(Math.random()*8)+2 : Math.floor(Math.random()*10));
					num0.forEach((num, i) => l > 1 && i === 0 ? num1.push(Math.floor(Math.random()*(num-1))+1) : num1.push(Math.floor(Math.random()*(num+1))));
					num0 = num0.join('')
					num1 = num1.join('')
					while (JSON.parse(getCookie('previousQuestion')) == [num0, OP, num1]) {
						let l = Math.floor(Math.random() * 3) + 1
						num0 = Array.from({length: l}, (_, i) => l > 1 && i === 0 ? Math.floor(Math.random()*8)+2 : Math.floor(Math.random()*10));
						num0.forEach((num, i) => l > 1 && i === 0 ? num1.push(Math.floor(Math.random()*(num-1))+1) : num1.push(Math.floor(Math.random()*(num+1))));
						num0 = num0.join('')
						num1 = num1.join('')
					}
				} else {
					num0=getCookie('multiplyNum0')
					num1=getCookie('multiplyNum1')
				}
				q = [num0, OP, num1]
				setCookie('question', JSON.stringify(q))
			} else {q = JSON.parse(getCookie('question'))}

			if (getCookie('display') == 'H') {document.getElementById('question').innerHTML=`${q[0]+q[1]+q[2]}`}
			else {document.getElementById('question').innerHTML=`${q[0]+'<br>'+'&nbsp;'.repeat(q[0].length*2+1)+q[1]+'<br>'+q[2]}`}

			el.style.display='block'
			answerEl.focus();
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
		}
	}
}

window.addEventListener('load', function() {
	document.querySelectorAll('input[type=submit]').forEach(function(button) {button.disabled=false;});
});

answerEl.addEventListener('beforeinput', (e) => {
	if (e.inputType === 'insertText') {
		e.preventDefault();
		answerEl.value = e.data + answerEl.value;
		answerEl.setSelectionRange(0, 0);
	} else if (e.inputType === 'deleteContentBackward') {
		e.preventDefault()
		answerEl.value = answerEl.value.slice(1)
		answerEl.setSelectionRange(0, 0);
	}
});