var guestList= ["Angela","Jack","Pam","James","Lara","Jason"] ;

function isGuest(gname,glist){
    if(glist.includes(gname) === true)
    {
        alert("You are a guest, welcome!");
    }
    else{
        alert("You are not a guest, you cannot enter!")
    }
}

var name = prompt("Please enter your name:");
isGuest(name,guestList);