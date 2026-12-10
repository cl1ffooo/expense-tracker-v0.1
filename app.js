
const balanceUserElement = document.getElementById('user-balance')
const balanceButton = document.getElementById('balance-button')
const balanceBlockElement = document.querySelector('.balance')
const totalCashElement = document.querySelector('.total_cash')
const amountElement = document.getElementById('amount')
const categoryElement = document.getElementById('category')
const commentElement = document.getElementById('comment')
const addButton = document.getElementById('add-button')
const totalCashProfitElement = document.querySelector('.total-cash__profit')
const totalCashExpenseElement = document.querySelector('.total-cash__expenses')
const transactionsListElement = document.querySelector('.history__list')
const historyRemoveButton = document.querySelector('.history__delete')
const historyItemElement = document.querySelector('.history__item')

let userBalance = 0
let totalProfit = 0
let totalExpenses = 0

const operations = [
	// {
	// 	cash: 300,
	// 	category: 'expense',
	// 	comment: 'Подарок',
	// }

]

balanceButton.onclick = () => {
	userBalance = parseInt(balanceUserElement.value)
	balanceBlockElement.remove()
	console.log(userBalance)
	totalCashElement.innerHTML = `${userBalance}`
}

function render() {
	transactionsListElement.innerHTML = ''
	for (let i = 0; i < operations.length; i++) {
		getTransactionsItemTemplate(operations[i], i)
	}
}

render()

totalCashElement.innerHTML = `${userBalance}`

function checkingAddingBalanceInCategory(currentBalance, category) {
	if (category === 'profit') {
		totalProfit += currentBalance
		userBalance += currentBalance
		totalCashProfitElement.innerHTML = `Прибыль: ${totalProfit} ₽`
		totalCashElement.innerHTML = `${userBalance}`
	} else if (category === 'expenses') {
		totalExpenses -= currentBalance
		userBalance -= currentBalance
		totalCashExpenseElement.innerHTML = `Расходы: ${totalExpenses} ₽`
		totalCashElement.innerHTML = `${userBalance}`
	}
}

addButton.onclick = () => {
	if (amountElement.value === '' || commentElement.value == '')  {
		return alert('Нехватает данных для добавления транзакции...')
	}
	const newOperation = {
		cash: parseInt(amountElement.value),
		category: categoryElement.value,
		comment: commentElement.value
	}
	amountElement.value = ''
	commentElement.value = ''
	operations.push(newOperation)
	render()
	checkingAddingBalanceInCategory(newOperation.cash, newOperation.category)
}

transactionsListElement.onclick = function(event) {
	const type = event.target.dataset.type
	const index = Number(event.target.dataset.index)
	if (type) {
		if (operations[index].category === 'profit') {
			userBalance -= operations[index].cash
			totalProfit -= operations[index].cash
			totalCashElement.innerHTML = `${userBalance}`
			totalCashProfitElement.innerHTML = `Прибыль: ${totalProfit} ₽`
		} else if (operations[index].category === 'expenses') {
			userBalance += operations[index].cash
			totalExpenses += operations[index].cash
			totalCashElement.innerHTML = `${userBalance}`
			totalCashExpenseElement.innerHTML = `Расходы: ${totalExpenses} ₽`
		}
		operations.splice(index, 1)	
	}
	render()
}

function getTransactionsItemTemplate(operation, index) {
	transactionsListElement.insertAdjacentHTML('beforeend', 
		`<li class="history__item" data-index='${index}'>
			<p class="history__balance">Сумма, ₽: ${operation.cash}</p>
			<p class="history__category">${operation.category === 'profit' ? 'Доход' : 'Расходы'}</p>
			<p class="history__comment">${operation.comment}</p>
			<button class="history__delete" type='button' data-index='${index}' data-type='remove'>×</button>
		</li>`)
}