let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let pieChart, barChart;

function addExpense(){
    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;
    let date = document.getElementById("date").value;

    if(name === "" || amount === "" || date === "") return;

    expenses.push({
        name,
        amount: Number(amount),
        date
    });

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";

    render();
}

function deleteExpense(index){
    expenses.splice(index,1);
    render();
}

function render(){
    let list = document.getElementById("list");
    let total = document.getElementById("total");
    let search = document.getElementById("search").value.toLowerCase();
    let month = document.getElementById("monthFilter").value;
    let topBox = document.getElementById("topExpense");

    list.innerHTML = "";

    let sum = 0;
    let filtered = expenses.filter(e => {
        let matchSearch = e.name.toLowerCase().includes(search);
        let matchMonth = month === "all" || new Date(e.date).getMonth() == month;
        return matchSearch && matchMonth;
    });

    let max = 0;
    let topName = "";

    filtered.forEach((e, index)=>{
        sum += e.amount;

        if(e.amount > max){
            max = e.amount;
            topName = e.name;
        }

        let li = document.createElement("li");

        li.innerHTML = `
        ${e.name} - ₹${e.amount} (${e.date})
        <span class="delete" onclick="deleteExpense(${index})">X</span>
        `;

        list.appendChild(li);
    });

    total.innerText = sum;

    topBox.innerText = topName ? `🔥 Highest: ${topName} (₹${max})` : "";

    localStorage.setItem("expenses", JSON.stringify(expenses));

    updateCharts(filtered);
}

function updateCharts(dataSet){
    let labels = dataSet.map(e=>e.name);
    let data = dataSet.map(e=>e.amount);

    let pieCtx = document.getElementById("pieChart");
    let barCtx = document.getElementById("barChart");

    if(pieChart) pieChart.destroy();
    if(barChart) barChart.destroy();

    pieChart = new Chart(pieCtx,{
        type:'pie',
        data:{
            labels:labels,
            datasets:[{data:data}]
        }
    });

    barChart = new Chart(barCtx,{
        type:'bar',
        data:{
            labels:labels,
            datasets:[{data:data}]
        }
    });
}

render();