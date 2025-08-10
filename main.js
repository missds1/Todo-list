
const input = document.querySelector("input")
const btn = document.querySelector("#create_btn")
const list = document.querySelector("#todo_list")

const createTodo = function (e) {
    if (!input.value.trim()) return alert("error")
    const div = document.createElement ("div")
    const h3 = document.createElement ("h3")
    const btndiv = document.createElement ("div")
    const edit = document.createElement ("button")
    const del = document.createElement ("button")
    btndiv.setAttribute ("class", "buttons_div")
    edit.setAttribute ("class", "edit_button")
    del.setAttribute ("class", "delete_button")
    div.setAttribute("class", "block_text")
    h3.innerText = input.value
    edit.innerText = "Edit"
    del.innerText = "Delete"
    list.append(div)
    div.append(h3)
    div.append(btndiv)
    btndiv.append(edit)
    btndiv.append(del)
    input.value = ""

    edit.addEventListener ("click", function() {
    const editor = prompt()
    if (!editor.trim()) return alert("error")
    h3.innerText = editor})

    del.addEventListener ("click", function() {
    div.remove()
})
}
input.addEventListener ("keydown", function(e) {
    if (e.key === "Enter") createTodo()
})
btn.addEventListener ("click", createTodo)









