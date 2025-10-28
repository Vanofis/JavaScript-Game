let userPoints = 0;
let computerPoints = 0;

let userNumber = 0;
let computerNumber = 0;

let doReset = false;
let username = "User";

const inputButton = document.getElementById("nameConfirm");

inputButton.addEventListener("click", ()=>
{
    username = document.getElementById("nameInput").value;
    if (username == "")
    {
        return;
    }

    document.getElementById("input").classList.add("hidden");
    document.getElementById("main").classList.remove("hidden");
    document.getElementById("playerName").innerHTML = username;
});

const rollButton = document.getElementById("roll");

rollButton.addEventListener("click", Roll);
UpdatePoints();
UpdateNumbers();

function Roll()
{
    if (doReset)
    {
        doReset = false;
        userPoints = 0;
        computerPoints = 0;

        UpdatePoints();
        UpdateNumbers();
        document.getElementById("winText").innerHTML = "";
    }

    userNumber = Math.floor(Math.random() * 10);
    computerNumber = Math.floor(Math.random() * 10);

    UpdateNumbers();

    userPoints++;
    computerPoints++;

    if (userNumber > computerNumber)
    {
        computerPoints--;
    }
    else if (userNumber < computerNumber)
    {
        userPoints--;
    }

    UpdatePoints();

    if (userPoints == 3)
    {
        document.getElementById("winText").innerHTML = username + " won";
        doReset = true;
    }
    else if (computerPoints == 3)
    {
        document.getElementById("winText").innerHTML = "Computer won";
        doReset = true;
    }
}

function UpdatePoints()
{
    document.getElementById("playerPoints").innerHTML = userPoints;
    document.getElementById("computerPoints").innerHTML = computerPoints;
}

function UpdateNumbers()
{
    document.getElementById("playerNumber").innerHTML = userNumber;
    document.getElementById("computerNumber").innerHTML = computerNumber;
}