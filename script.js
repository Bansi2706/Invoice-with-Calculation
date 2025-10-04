let count = 0;

// Add new item
function addItem() {
  count++;
  const tableBody = document.querySelector("#itemsTable tbody");
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${count}</td>
    <td><input type="text" class="particular" placeholder="Item name"></td>
    <td><input type="number" class="qty" value="1" min="1"></td>
    <td><input type="number" class="rate" value="0" min="0"></td>
    <td class="amount">0</td>
    <td><button class="delBtn">🗑️</button></td>
  `;

  tableBody.appendChild(row);
  updateTotals();
}

function deleteRow(btn) {
  btn.parentElement.parentElement.remove();
  updateTotals();
}

function updateTotals() {
  let subtotal = 0;
  const rows = document.querySelectorAll("#itemsTable tbody tr");

  rows.forEach((row) => {
    const qty = Number(row.querySelector(".qty").value);
    const rate = Number(row.querySelector(".rate").value);
    const amount = qty * rate;
    row.querySelector(".amount").textContent = amount.toFixed(2);
    subtotal += amount;
  });

  const gst = subtotal * 0.05;
  const net = subtotal + gst;

  document.getElementById("subtotal").textContent = subtotal.toFixed(2);
  document.getElementById("gst").textContent = gst.toFixed(2);
  document.getElementById("netamt").textContent = net.toFixed(2);

  document.getElementById("Psubtotal").textContent = subtotal.toFixed(2);
  document.getElementById("Pgst").textContent = gst.toFixed(2);
  document.getElementById("Pnetamt").textContent = net.toFixed(2);

  updatePreview();
}

// Update invoice preview
function updatePreview() {
  document.getElementById("Pcustomer").innerHTML = "<strong>Customer :</strong> " + document.getElementById("customer").value;
  document.getElementById("Paddress").innerHTML = "<strong>Address :</strong> " + document.getElementById("address").value;
  document.getElementById("Pcity").innerHTML = "<strong>City :</strong> " + document.getElementById("city").value;
  document.getElementById("PInvNo").innerHTML = "<strong>Invoice No. :</strong> " + document.getElementById("invNo").value;
  document.getElementById("PInvDate").innerHTML = "<strong>Invoice Date :</strong> " + document.getElementById("InvDate").value;

  const previewTable = document.querySelector("#PreviewTable tbody");
  previewTable.innerHTML = "";

  const rows = document.querySelectorAll("#itemsTable tbody tr");
  rows.forEach((row, index) => {
    const p = row.querySelector(".particular").value;
    const q = row.querySelector(".qty").value;
    const r = row.querySelector(".rate").value;
    const a = row.querySelector(".amount").textContent;

    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${index + 1}</td><td>${p}</td><td>${q}</td><td>${r}</td><td>${a}</td>`;
    previewTable.appendChild(tr);
  });
}

document.getElementById("addBtn").addEventListener("click", addItem);

document.addEventListener("input", (e) => {
  if (e.target.classList.contains("qty") || e.target.classList.contains("rate")) {
    updateTotals();
  }
  if (["customer", "address", "city", "invNo", "InvDate"].includes(e.target.id)) {
    updatePreview();
  }
});

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("delBtn")) {
    deleteRow(e.target);
  }
});
