## PHAN A — KIEM TRA DOC HIEU

### Cau A1 — DOM Tree
**DOM tree (rut gon):**
```
#app
- header
  - h1
  - nav
    - a.active
    - a
    - a
- main
  - form#todoForm
    - input#todoInput
    - button
  - ul#todoList
    - li.todo-item
    - li.todo-item.completed
```

**querySelector:**
- h1: `document.querySelector("h1")`
- input trong form: `document.querySelector("#todoForm input")`
- tat ca .todo-item: `document.querySelectorAll(".todo-item")`
- link active: `document.querySelector("nav a.active")`
- li dau tien: `document.querySelector("#todoList li:first-child")`
- tat ca a trong nav: `document.querySelectorAll("nav a")`

**DOM la gi?**
- DOM (Document Object Model) la cau truc cay duoc trinh duyet tao ra tu HTML.
- Moi the HTML tro thanh mot node trong cay DOM.
- JavaScript su dung DOM de truy cap va thay doi giao dien trang web.

**So sanh:**
- querySelector() tra ve phan tu dau tien tim thay.
- querySelectorAll() tra ve NodeList chua tat ca phan tu phu hop.

### Cau A2 — innerHTML vs textContent
- `innerHTML`: set/lay HTML string, co the render tag.
- `textContent`: set/lay text thuan, khong parse HTML.

XSS: neu user nhap `<img onerror=...>` va gan vao `innerHTML` thi script co the chay.
Cach sua: dung `textContent` hoac sanitize input.
```javascript
const userInput = document.querySelector("#search").value;
document.querySelector("#result").textContent = userInput;
```

**Vi du:**

```javascript
element.innerHTML = "<b>Hello</b>";

### Cau A3 — Event Bubbling
- Click button: output `BUTTON` -> `INNER` -> `OUTER`.
- Neu `stopPropagation()`: chi in `BUTTON`.

```md
**Ung dung cua Event Bubbling:**
- Event Delegation.
- Quan ly nhieu phan tu bang mot event listener duy nhat.
- Tang hieu nang khi lam viec voi danh sach lon.
```

## PHAN C — DEBUG & PHAN TICH

### Cau C1 — Debug DOM Code (cac loi chinh)
1) `addEventListener("onclick", ...)` sai -> phai la `"click"`.
2) `countDisplay = count;` sai -> `countDisplay.textContent = count;`.
3) `historyList.innerHTML = null;` nen la `""`.
4) `item.remove;` sai -> `item.remove()`.
5) `countDisplay.innerHTML = count;` nen dung `textContent` de an toan.
6) `count` tu localStorage la string -> can `Number(...)`.
7) `deleteHistory` khong can do `this`, dung delegation se tot hon.
8) Missing load history tu localStorage vao list.

**Loi ich sau khi sua:**
- Code de doc va de bao tri hon.
- Giam kha nang phat sinh bug.
- Tang tinh on dinh cua chuong trinh.
- Cai thien hieu nang thao tac DOM.

### Cau C2 — Performance
1) Bind 1000 events gay ton bo nho, kho bao tri. Event delegation chi bind 1 listener len parent, giam chi phi.
2) DocumentFragment gom cac node truoc, chi append 1 lan -> giam reflow/repaint.
```javascript
const frag = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) {
    const div = document.createElement("div");
    div.textContent = `Item ${i}`;
    frag.appendChild(div);
}
document.body.appendChild(frag);
```
**Loi ich cua DocumentFragment:**
- Giam so lan thao tac truc tiep voi DOM.
- Giam reflow va repaint.
- Tang toc do render giao dien.
- Hieu qua voi danh sach co nhieu phan tu.

**Ket luan:**
Event Delegation va DocumentFragment la hai ky thuat quan trong de toi uu hieu nang JavaScript khi thao tac voi DOM.