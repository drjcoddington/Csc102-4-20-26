 var arrayOfNames = ["Ely", "Trent", "Cory", "jill"];// global and accessible to all functions

function startArray()
{
    //create an array
   
    var array2 = [];
    var i;

    for (i = 0; i < arrayOfNames.length; i++)
    {
        alert(arrayOfNames[i]);
    }
}

function showArray()
{
    var allItems = "";
    var i;
     for (i = 0; i < arrayOfNames.length; i++)
     {
        allItems += arrayOfNames[i];
        allItems += " ";
     }
     document.getElementById("result").innerHTML = allItems;
}
function addFront()
{
    document.getElementById("formAdd").hidden = false;
   // arrayOfNames.unshift("Jacobi");
}

function addBack()
{
    arrayOfNames.push("Daniel");
}

function remFront()
{
    arrayOfNames.shift();
}

function remBack()
{
    arrayOfNames.pop();
}

function findItem()
{
    var found = false;
    found = arrayOfNames.includes("jill");
    if (!found)
    {
        document.getElementById("result").innerHTML = "Jill is not found in the list";
    }
    else
    {
         document.getElementById("result").innerHTML = "Jill IS in the list";
    }
}

function addSpecific()
{
    var item = document.getElementById("addItem").value;
    arrayOfNames.unshift(item);
    document.getElementById("formAdd").hidden = true;
}
