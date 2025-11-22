/* ============================
   Funciones Globales
============================ */
function showAlert(msg, tipo="info"){
    const alertDiv = document.createElement("div");
    alertDiv.textContent = msg;
    alertDiv.style.padding = "12px";
    alertDiv.style.margin = "10px";
    alertDiv.style.borderRadius = "8px";
    alertDiv.style.color = "#fff";
    switch(tipo){
        case "success": alertDiv.style.background="#28a745"; break;
        case "danger": alertDiv.style.background="#dc3545"; break;
        case "warning": alertDiv.style.background="#ffc107"; alertDiv.style.color="#000"; break;
        default: alertDiv.style.background="#2a7de1";
    }
    document.body.prepend(alertDiv);
    setTimeout(()=>alertDiv.remove(), 3000);
}

function logout(){
    localStorage.removeItem("gp_loggedUser");
    alert("Sesión cerrada");
    window.location.href="login.html";
}

function checkLogin(){
    const user = localStorage.getItem("gp_loggedUser");
    if(!user) window.location.href="login.html";
}

function filterByState(listId, estado){
    const items = document.querySelectorAll(`#${listId} tr`);
    items.forEach(item=>{
        const statusCell = item.cells[3];
        if(!statusCell) return;
        if(estado==="all" || statusCell.textContent===estado) item.style.display="table-row";
        else item.style.display="none";
    });
}

/* ============================
   Gestión de Usuarios
============================ */
let users = JSON.parse(localStorage.getItem("gp_users")) || [{user:"admin", pass:"1234"}];

function renderUsers(){
    const userTable = document.getElementById("userTable");
    if(!userTable) return;
    userTable.innerHTML = "";
    users.forEach((u,i)=>{
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${i+1}</td>
        <td>${u.user}</td>
        <td>
            <button class="btn btn-primary" onclick="editUser(${i})"><i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-danger" onclick="deleteUser(${i})"><i class="fa-solid fa-trash"></i></button>
        </td>`;
        userTable.appendChild(row);
    });
}

function addUser(username, password, id=null){
    if(id===null) users.push({user:username, pass:password});
    else users[id] = {user:username, pass:password};
    localStorage.setItem("gp_users", JSON.stringify(users));
    renderUsers();
}

function editUser(i){
    document.getElementById("userId").value = i;
    document.getElementById("username").value = users[i].user;
    document.getElementById("userpass").value = users[i].pass;
}

function deleteUser(i){
    if(confirm("¿Eliminar usuario?")){
        users.splice(i,1);
        localStorage.setItem("gp_users", JSON.stringify(users));
        renderUsers();
    }
}

/* ============================
   Gestión de Inventarios
============================ */
let inventory = JSON.parse(localStorage.getItem("gp_inventory")) || [];

function renderInventory(){
    const invTable = document.getElementById("inventoryTable");
    if(!invTable) return;
    invTable.innerHTML = "";
    inventory.forEach((item,i)=>{
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${i+1}</td>
        <td>${item.name}</td>
        <td>${item.qty}</td>
        <td>
            <button class="btn btn-primary" onclick="editInventory(${i})"><i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-danger" onclick="deleteInventory(${i})"><i class="fa-solid fa-trash"></i></button>
        </td>`;
        invTable.appendChild(row);
    });
}

function addInventory(name, qty, id=null){
    if(id===null) inventory.push({name:name, qty:qty});
    else inventory[id] = {name:name, qty:qty};
    localStorage.setItem("gp_inventory", JSON.stringify(inventory));
    renderInventory();
}

function editInventory(i){
    document.getElementById("inventoryName").value = inventory[i].name;
    document.getElementById("inventoryQty").value = inventory[i].qty;
    document.getElementById("inventoryId").value = i;
}

function deleteInventory(i){
    if(confirm("¿Eliminar producto?")){
        inventory.splice(i,1);
        localStorage.setItem("gp_inventory", JSON.stringify(inventory));
        renderInventory();
    }
}

/* ============================
   Gestión de Órdenes
============================ */
let orders = JSON.parse(localStorage.getItem("gp_orders")) || [];

function renderOrders(){
    const ordersTable = document.getElementById("ordersTable");
    if(!ordersTable) return;
    ordersTable.innerHTML = "";
    orders.forEach((o,i)=>{
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${i+1}</td>
        <td>${o.desc}</td>
        <td>${o.date}</td>
        <td>${o.status}</td>
        <td>
            <button class="btn btn-primary" onclick="editOrder(${i})"><i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-danger" onclick="deleteOrder(${i})"><i class="fa-solid fa-trash"></i></button>
        </td>`;
        ordersTable.appendChild(row);
    });
}

function addOrder(desc, date, status, id=null){
    if(id===null) orders.push({desc:desc, date:date, status:status});
    else orders[id] = {desc:desc, date:date, status:status};
    localStorage.setItem("gp_orders", JSON.stringify(orders));
    renderOrders();
}

function editOrder(i){
    document.getElementById("orderId").value = i;
    document.getElementById("orderDesc").value = orders[i].desc;
    document.getElementById("orderDate").value = orders[i].date;
    document.getElementById("orderStatus").value = orders[i].status;
}

function deleteOrder(i){
    if(confirm("¿Eliminar orden?")){
        orders.splice(i,1);
        localStorage.setItem("gp_orders", JSON.stringify(orders));
        renderOrders();
    }
}

/* ============================
   Inicialización de Formularios
============================ */
document.addEventListener("DOMContentLoaded", ()=>{
    renderUsers();
    renderInventory();
    renderOrders();

    const userForm = document.getElementById("userForm");
    if(userForm){
        userForm.addEventListener("submit",(e)=>{
            e.preventDefault();
            const id = document.getElementById("userId").value;
            const username = document.getElementById("username").value;
            const userpass = document.getElementById("userpass").value;
            addUser(username,userpass,id===""?null:parseInt(id));
            userForm.reset(); document.getElementById("userId").value="";
        });
        document.getElementById("cancelUser")?.addEventListener("click", ()=>{
            userForm.reset(); document.getElementById("userId").value="";
        });
    }

    const inventoryForm = document.getElementById("inventoryForm");
    if(inventoryForm){
        inventoryForm.addEventListener("submit",(e)=>{
            e.preventDefault();
            const id = document.getElementById("inventoryId")?.value;
            const name = document.getElementById("inventoryName").value;
            const qty = document.getElementById("inventoryQty").value;
            addInventory(name, qty, id===""?null:parseInt(id));
            inventoryForm.reset();
            if(document.getElementById("inventoryId")) document.getElementById("inventoryId").value="";
        });
    }

    const orderForm = document.getElementById("ordersForm");
    if(orderForm){
        orderForm.addEventListener("submit",(e)=>{
            e.preventDefault();
            const id = document.getElementById("orderId")?.value;
            const desc = document.getElementById("orderDesc").value;
            const date = document.getElementById("orderDate").value;
            const status = document.getElementById("orderStatus").value;
            addOrder(desc, date, status, id===""?null:parseInt(id));
            orderForm.reset();
            if(document.getElementById("orderId")) document.getElementById("orderId").value="";
        });
    }
});
