document.addEventListener("DOMContentLoaded", function() {
    const link = "https://gist.githubusercontent.com/rconnolly/d37a491b50203d66d043c26f33dbd798/raw/37b5b68c527ddbe824eaed12073d266d5455432a/clothing-compact.json"
    const home = document.querySelector("#home")
    const browse = document.querySelector("#browse")
    const about = document.querySelector("#about")
    const product = document.querySelector("#singleProduct")
    const userCart = document.querySelector("#userCart")
    let dataArray = new Array ()
    //let itemCart
    //let cartNum

    //later me implement something to check if local files, for now use fetch
    if(JSON.parse(localStorage.getItem("dataArray")) == null){
        //move fetch
        console.log("data from fetch")
        fetch(link)
        .then (response => response.json())
        .then (data => {
        console.log(JSON.parse(localStorage.getItem("dataArray")))
        data.forEach(e => {
            //console.log(e)
            //let item =createItem(e.id, e.name, e.gender, e.category, e.description, e.price, e.cost, e.color, e.sizes, e.materials, e.sales)
            //console.log(e)
            dataArray.push(e)
           // console.log(item)
           //addMainProductCard(e, browse)
           //console.log(dataArray[1])
        })
        localStorage.setItem("dataArray", JSON.stringify(dataArray))
        itemCart = new Array ()
        localStorage.setItem("userCart", JSON.stringify(itemCart))
        cartNum =0
    });
        
    }else{
        console.log("data from local storage")
        dataArray = JSON.parse(localStorage.getItem("dataArray"))
        console.log(dataArray)
        itemCart = JSON.parse(localStorage.getItem("userCart"))
        console.log(itemCart)
        if(itemCart==null || itemCart.length === 0){
            //console.log("AAAA")
            itemCart = new Array()
            cartNum =0
            localStorage.setItem("userCart", JSON.stringify(itemCart))
        }else{
            console.log(itemCart.length)
            cartNum = itemCart.length
            console.log("this is running now")
            document.querySelector("#cartNum").innerHTML = cartNum
            
        }
        //cartNum = itemCart.length
    }
    
        
        //copy whatever is down here to the local files future me
        //console.log(dataArray[1])
        genderDisplay = document.querySelector("#gender")
        createCheckboxItem("mens", genderDisplay)
        createCheckboxItem("womens", genderDisplay)
        //console.log(genderDisplay.children);
        catagoryDisplay = document.querySelector("#catagory")
        createCheckboxItem("Bottoms", catagoryDisplay)
        createCheckboxItem("Dresses", catagoryDisplay)
        createCheckboxItem("Outerwear", catagoryDisplay)
        createCheckboxItem("Tops", catagoryDisplay)
        sizeDisplay = document.querySelector("#size")
        createCheckboxItem("XS", sizeDisplay)
        createCheckboxItem("S", sizeDisplay)
        createCheckboxItem("M", sizeDisplay)
        createCheckboxItem("L", sizeDisplay)
        createCheckboxItem("XL", sizeDisplay)
        colourDisplay = document.querySelector("#colour")
        createCheckboxItem("Beige", colourDisplay)
        createCheckboxItem("Black", colourDisplay)
        createCheckboxItem("Blue", colourDisplay)

        let checkedData = new Array()
        //add this stuff into checkbox creator item!
        
        
        largeItemDiv = document.querySelector("#itemsToDisplay")
        dataArray.forEach(e => {
           // addMainProductCard(e, largeItemDiv)
        })
        //hide big hard page to do so foar
        browse.style.display = "none";
        //about.style.display = "none";
        product.style.display = "none";
        userCart.style.display = "none";

        const homeButton = document.querySelector("#Home");
        homeButton.addEventListener("click", e => {
            //ITS A LOWER CASE C!
            browse.style.display = "none";
            product.style.display = "none";
            about.style.display = "none";
            home.style.display = ""
            userCart.style.display = "none";
            //console.log("test home")
        })
        const browseButton = document.querySelector("#Browse")
        browseButton.addEventListener("click", e => {
            //console.log("test browse")
            browse.style.display = "";
            product.style.display = "none";
            about.style.display = "none";
            home.style.display = "none"
            userCart.style.display = "none";

        })
        //come back to this about one to display a propper pop up
        const aboutButton = document.querySelector("#About")
        aboutButton.addEventListener("click", e => {
            console.log("test")
            about.style.display = "flex"

            const closeAbout = document.querySelector("#closeAbout")
            closeAbout.addEventListener("click", e => {
                    about.style.display = ""
        })
            //about.style.display = "";
            //console.log("test about")
        })
        document.querySelector("#cartDiv").addEventListener("click", e=> {
            //console.log("AAAAA");
            browse.style.display = "none";
            product.style.display = "none";
            about.style.display = "none";
            home.style.display = "none"
            userCart.style.display = "";
            let total = 0

            productTable = document.querySelector("#prodTable")
            productTable.innerHTML = "<tr><th>Items</th><th>Color</th><th>Size</th><th>Quantity</th><th>Subtotal</th></tr>"
            itemCart.forEach(item => {
                console.log(item)
                tabRow = document.createElement("tr")
                itemImage = document.createElement("td")
                itemImage.id = "shoppingCartImage";
                deleteButton = document.createElement("button")
                deleteButton.innerHTML = " - "
                deleteButton.addEventListener("click", e => {
                    
                    let row = e.target.closest("tr"); 
                    itemCart.forEach(element => {
                        if(element==item){
                            index = itemCart.indexOf(element)
                            itemCart.splice(index, 1)
                            localStorage.setItem("userCart", JSON.stringify(itemCart))
                            //console.log("itemCart:" + itemCart)

                        }
                    })  
                        if (row) {
                            row.remove();
                            cartItems = document.querySelector("#cartNum")

                            //console.log(Number(cartItems.innerHTML) + 1)
                            cartItems.innerHTML = Number(cartItems.innerHTML) -1;                   
                        }
                    
                });
                
                itemImage.appendChild(deleteButton);
                tempImage = document.createElement("div")
                tempImage.style.height= "100px"
                tempImage.style.width = "100px"
                tempImage.style.backgroundColor  = "grey"
                itemImage.appendChild(tempImage)

                span=document.createElement("span")
                span.innerHTML = item.name
                itemImage.appendChild(span)

                itemColor = document.createElement("td")
                itemColor.innerHTML = item.color[0].name
                console.log(item.color[0].hex)

                itemSize = document.createElement("td")
                itemSize.innerHTML = item.sizes[0]


                itemPrice = document.createElement("td")
                itemPrice.innerHTML = "$"+item.price
                total = total + Number(item.price)
                console.log(total)
                itemQuantity = document.createElement("td")
                itemQuantity.innerHTML = 1

                itemSUbtotal = document.createElement("td")
                
                tabRow.appendChild(itemImage)
                tabRow.appendChild(itemColor)
                tabRow.appendChild(itemSize)
                tabRow.appendChild(itemQuantity)
                tabRow.appendChild(itemPrice)


                productTable.appendChild(tabRow)

                //console.log(document.querySelector("#Merchandise"))
                document.querySelector("#Merchandise").innerHTML = "Merchandise: $" +total
                document.querySelector("#Shipping").innerHTML = "Shipping: Standard"
                document.querySelector("#Tax").innerHTML ="tax: " +"5%"
                let finalTotal = (Number(total) * 1.05)
                document.querySelector("#Total").innerHTML = "total: $"+finalTotal
                //console.log(document.querySelector("#Total"))

            })
            document.querySelector("#shipType").addEventListener("change", e => {
                console.log(e.target.value)
                document.querySelector("#Shipping").innerHTML ="Shipping: " +e.target.value
            })

            document.querySelector("#shipDest").addEventListener("change", e => {
                console.log(e.target.value)
                if(e.target.value == "Canada"){
                    document.querySelector("#Tax").innerHTML ="tax: " +"5%"
                    let finalTotal = (Number(total) * 1.05)
                    document.querySelector("#Total").innerHTML = "total: "+finalTotal
                    //document.querySelector("#Total").innnerHTML = (total * 1.05)
                }else{
                    document.querySelector("#Tax").innerHTML ="tax: 0%"
                    //let finalTotal = total
                    document.querySelector("#Total").innerHTML = "total: $"+total
                }
                
            })
            document.querySelector("#Checkout").addEventListener("click", e=> {
                alert("Cart sicsessfully Purchased, taking you back to the main screen")
                cartNum = 0
                itemCart = new Array()
                localStorage.setItem("userCart", JSON.stringify(itemCart))
                total =0
                browse.style.display = "none";
                product.style.display = "none";
                about.style.display = "none";
                home.style.display = ""
                userCart.style.display = "none";
                document.querySelector("#Merchandise").innerHTML = "Merchandise"
                document.querySelector("#Shipping").innerHTML = "Shipping"
                document.querySelector("#Tax").innerHTML ="tax"
                document.querySelector("#Total").innerHTML = "total"
                cartItems.innerHTML =0;
                document.querySelector("cartNum").innerHTML = "0";


            })

            

        })
        document.querySelector("#shopNow").addEventListener("click", e=> {
                browse.style.display = "";
                product.style.display = "none";
                about.style.display = "none";
                home.style.display = "none"
                userCart.style.display = "none";
        })

        document.querySelector("#LogoDiv").addEventListener("click", e=> {
            browse.style.display = "none";
                product.style.display = "none";
                about.style.display = "none";
                home.style.display = ""
                userCart.style.display = "none";
        })
        



        const checkbox = document.querySelectorAll("#checkItemRequirement")
        const curResults = document.querySelector("#currResults")
            //console.log(checkbox)
        //const checkedData = new Array()
            checkbox.forEach (e => {
                //console.log(e)
                e.addEventListener("click", y => {
                    //console.log(e.checked);
                    if(e.checked == true){
                        checkedData.push(e.name);
                        //console.log(checkedData)
                        item = document.createElement("div")
                        item.innerHTML = e.name
                        curResults.appendChild(item)
                        getSortedItems(dataArray, largeItemDiv, checkedData, itemCart );

                    }else{
                        e.checked = false
                        //const index = checkedData.indexOf(e.name)
                        checkedData = checkedData.filter(item => item != e.name)
                        console.log(checkedData)


                       largeItemDiv.innerHTML = ""
                        getSortedItems(dataArray, largeItemDiv, checkedData, itemCart );
                        curResults.innerHTML = ""
                        checkbox.forEach (e => {
                //console.log(e)
                            
                    //console.log(e.checked);
                                if(e.checked == true){
                                    checkedData.push(e.name);
                        //console.log(checkedData)
                                    item = document.createElement("div")
                                    item.innerHTML = e.name
                                    curResults.appendChild(item)
                                    //getSortedItems(dataArray, largeItemDiv, checkedData );
                                }
                        })
                        if(checkedData.length == 0){
                            console.log("test")
                            while(largeItemDiv.lastElementChild){
                            largeItemDiv.removeChild(largeItemDiv.lastElementChild)}
                        }
                        //work on removing last item brain tired
                                

                        

                    }
                })
            })

            const clearButton = document.querySelector("#clear")
            clearButton.addEventListener("click", e=> {
                //console.log("test");
                checkbox.forEach(i => {
                    i.checked = false
                })
                curResults.innerHTML = ""
                while(largeItemDiv.lastElementChild){
                largeItemDiv.removeChild(largeItemDiv.lastElementChild)}

            })
          
        
    })
    
    
    
    

function getSortedItems(itemList, where, arrayOfSort, itemCart){
    
    //console.log(arrayOfSort)
    //console.log( arrayOfSort instanceof Array);
    //console.log(arrayOfSort[0])
    //let sortArray = Object.entries(arrayOfSort)
    let arrayOfItems = itemList
    //console.log( typeof sortArray)
    let totalSizes = ""

    arrayOfSort.forEach(entry => {
        let sorted = false
        let tempArr = new Array()
        arrayOfItems.forEach(item => {
            if(entry===item.gender){
                tempArr.push(item)
                sorted = true
            }else if (entry===(item.category)){
                tempArr.push(item)
                sorted = true
            }else if (item.sizes.includes(entry)){
                tempArr.push(item)
                sorted = true
            }else if (item.color.some(c => c.name.includes(entry))){
                tempArr.push(item)
                sorted = true
            }

        })
        if(sorted = false){
            arrayOfItems = new Array()
        }else{
            arrayOfItems = tempArr
            tempArr = new Array()
        }
    })

    console.log(arrayOfItems)
    where.innerHTML = ""
    arrayOfItems.forEach( e => {
        addMainProductCard(e, where, itemCart, arrayOfItems)
    })
    /*
    arrayOfItems.forEach(item => {

        if(arrayOfSort[0]===(item.gender)){
            arrayOfItems.push(item)
        }
        
        if(arrayOfSort.includes(item.category)){
            arrayOfItems.push(item)
        }

        if (arrayOfSort.every(size => item.sizes.includes(size))) {
            arrayOfItems.push(item);
        }


        if (arrayOfSort.some(color => item.color.some(c => c.name.includes(color)))) {
            arrayOfItems.push(item);
        }
        
       
    })
 */
    
    
}
function addMainProductCard(item, where, itemCart, arrayOfItems){
    const template = document.querySelector('#productCardMain')
    const copy = template.content.cloneNode(true)
    copy.querySelector("#title").innerHTML = item.name
    copy.querySelector("#price").innerHTML = "$ "+item.price
   
   
   copy.querySelector("#addToCart").addEventListener("click", i => {
    //console.log("Test")
    cartItems = document.querySelector("#cartNum")

    //console.log(Number(cartItems.innerHTML) + 1)
    cartItems.innerHTML = Number(cartItems.innerHTML) + 1;

    itemCart.push(item)
    localStorage.setItem("userCart", JSON.stringify(itemCart))
    //console.log(itemCart)
   })
   
    copy.querySelector("#productSmallImage").style.height= "150px"
    copy.querySelector("#productSmallImage").style.width = "150px"
    copy.querySelector("#productSmallImage").style.backgroundColor  = "grey"
    

    copy.querySelector("#productSmallImage").addEventListener("click", function () {
        const product = document.querySelector("#singleProduct")
        browse.style.display = "none";
        product.style.display = "";
        about.style.display = "none";
        home.style.display = "none"

        const breadcrumString = "Home > "+item.gender + " > "+ item.category + " > " + item.name
        let breadcrumItem = document.querySelector("#breadcrimsText")
        breadcrumItem.innerHTML = breadcrumString
        //console.log(navString)

        imageContainers = document.querySelector("#photobox")
        smallImageDiv = document.createElement("div")
        smallImageDiv.style.backgroundColor = "grey"
        smallImageDiv.style.width = "100%"
        smallImageDiv.style.height = "100%"
        smallImageDiv.style.gridColumn = "1"

        smallImage2 = document.createElement("div")
        smallImage2.style.backgroundColor = "grey"
        smallImage2.style.width = "100%"
        smallImage2.style.height = "100%"
        smallImage2.style.gridColumn = "2"

        mainImage = document.createElement("div")
        mainImage.style.backgroundColor = "grey"
        mainImage.style.width = "100%"
        mainImage.style.height = "100%"
        mainImage.style.gridRow = "1/3"
        mainImage.style.gridColumn = "1/3"

        imageContainers.appendChild(mainImage)
        imageContainers.appendChild(smallImageDiv)
        imageContainers.appendChild(smallImage2)


        let productTitle = document.querySelector("#productTitle")
        let productDescription = document.querySelector("#productDescription")
        let productPrice = document.querySelector("#productPrice")
        let productMaterial = document.querySelector("#productMaterial")

        productTitle.innerHTML = item.name
        productDescription.innerHTML = item.description
        

        let price = item.price
        priceWithDolar = "$" + price

        productPrice.innerHTML = priceWithDolar

        productMaterial.innerHTML = item.material

        let sizeBox = document.querySelector("#itemSizes")
        sizeBox.innerHTML = ""
        item.sizes.forEach(e => {
            //console.log("test")
            individualSize = document.createElement("div")
            individualSize.innerHTML = e
            individualSize.style.width = "40px"
            individualSize.style.height = "40px"
            individualSize.style.border = "1px solid black"
            //individualSize.style.margin = "auto"
            sizeBox.appendChild(individualSize);
        })

        let colourBox = document.querySelector("#itemColour")
        colourBox.innerHTML = ""
        item.color.forEach(e=> {
            console.log("test");
            let individualColour = document.createElement("div")
            //individualColour.innerHTML = e.name
            individualColour.style.width = "40px"
            individualColour.style.height = "40px"
            individualColour.style.border = "1px solid black"
            individualColour.style.backgroundColor = e.hex
            console.log(individualColour)
            
            colourBox.appendChild(individualColour)

        })

        document.querySelector("#addIndividualToCart").addEventListener("click", e => {
            //console.log("test")
            cartItems = document.querySelector("#cartNum")

            //console.log(Number(cartItems.innerHTML) + 1)
            let itemsWanted = document.querySelector("#userQuantity")
            let wantedValue = itemsWanted.value.trim();
            console.log(wantedValue)
            itemsWantedNum = Number(wantedValue)
            console.log(itemsWantedNum)
            if(isNaN(itemsWantedNum)){
                console.log("AAAA")
            }else{
                cartItems.innerHTML = Number(cartItems.innerHTML) + itemsWantedNum;

                itemCart.push(item)
                //console.log(itemCart)
                localStorage.setItem("userCart", JSON.stringify(itemCart))
            }
            

        })

        let relatedItems = document.querySelector("#relatedProductsBox")
        relatedItems.innerHTML = ""
        let countOfRelatedItems =0
        arrayOfItems.forEach(i=> {
            if(item.category == i.category&&countOfRelatedItems < 4){
                checkOutItemDiv = document.createElement("div")
                addMainProductCard(i, checkOutItemDiv, itemCart, arrayOfItems)
                relatedItems.appendChild(checkOutItemDiv);
                countOfRelatedItems+=1;
            }
        })



    })
    where.appendChild(copy)
    

}
function createCheckboxItem(whatTracking, where){
    const template = document.querySelector('#checkboxItem')
    const copy = template.content.cloneNode(true)
    checkbox = copy.querySelector("#checkItemRequirement")
    checkbox.name = whatTracking
    copy.querySelector("#checkboxText").innerHTML = whatTracking
    
    
    
    where.appendChild(copy);
}
function changeToSingleItem(){
    //console.log("test")
    const product = document.querySelector("#singleProduct")

    browse.style.display = "none";
    product.style.display = "";
    about.style.display = "none";
    home.style.display = "none"
    userCart.style.display = "none";


}



