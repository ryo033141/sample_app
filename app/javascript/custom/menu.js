// トグルリスナーを追加してクリックをリッスンする
document.addEventListener("turbo:load",function() {
    let hamburger = document.querySelector("#hamburger");
    if (hamburger){
        hamburger.addEventListener("click", function(event) {
        event.preventDefault();
        let menu = document.querySelector("#navbar-menu");
        menu.classList.toggle("collapse");
        });
    }

    let account = document.querySelector("#account");
    if(account) {
        account.addEventListener("click",function(event) {
            event.preventDefault();
            let menu = document.querySelector("#dropdown-menu");
            menu.classList.toggle("active");
        });
    }
});

function addToggleListener(selected_id,menu_id,toggle_class) {
    let selected_element = document.querySelector(`#${selected_id}`);
    selected_element.addEventListener("click",function(event) {
        event.preventDefault();
        let menu = document.querySelector(`#${menu_id}`);
    });
}

document.addEventListener("turbo:load",function() {
    addToggleListener("hambuger","navbar-menu","collapse");
    addToggleListener("account","dropdown-menu","active");
});