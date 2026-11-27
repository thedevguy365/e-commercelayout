

const darkmode = document.getElementById("darkmode");
const lightmode = document.getElementById("lightmode");
const background = document.getElementById("background");
const header = document.getElementById("header");
const shoplink = document.getElementById("shoplink");
const coll = document.getElementById("coll");
const about = document.getElementById("about");
const menubtn = document.getElementById("menubtn");
const menubtndark = document.getElementById("menubtndark");
const cartbtn = document.getElementById("cartbtn");
const cartbtndark = document.getElementById("cartbtndark");
const navbar = document.getElementById("navbar");
const srchbox = document.getElementById("srchbox");
const cartnumdiv = document.getElementById("cartnumdiv");
const cartnumber = document.getElementById("cartnumber");
const herodiv = document.getElementById("herodiv");
const herotext = document.getElementById("herotext");
const smallherotxt = document.getElementById("smallherotxt");
const explrbtn = document.getElementById("explrbtn");
const shopalltext = document.getElementById("shopalltext");
const product = document.getElementById("product");
const fltbtn = document.getElementById("filters");
const fltbtndrk = document.getElementById("filterdark");
const featured = document.getElementById("featured");
const stockboxs = document.querySelectorAll('.stockbox');
const stockbox2prods = document.querySelectorAll('.stockbox2prod');
const stockbox3prods = document.querySelectorAll('.stockbox3prod');
const stockbox7prods = document.querySelectorAll('.stockbox7prod');
const stockbox4 = document.getElementById("stockbox4");
const stockbox5 = document.getElementById("stockbox5");
const stockbox6 = document.getElementById("stockbox6");
const stockbox8 = document.getElementById("stockbox8");
const addbtns = document.querySelectorAll('.addbtn');
const imgslts = document.querySelectorAll('.imgslt');
const productcardss = document.querySelectorAll('.productcards');
const prdnames = document.querySelectorAll('.prdname');
const prices = document.querySelectorAll('.price');
const prodcodes = document.querySelectorAll('.prdcode');
const clickmenubox = document.getElementById("clickmenubox");
const broshdng = document.getElementById("broshdng");
const clsfprods = document.getElementById("clsfprods");
const prod1 = document.getElementById("prod1");
const prod2 = document.getElementById("prod2");
const prod3 = document.getElementById("prod3");
const prod4 = document.getElementById("prod4");
const prod5 = document.getElementById("prod5");
const closebtn = document.getElementById("closebtn");
const closebtndark = document.getElementById("closebtndark");
const fltrsrch = document.getElementById("fltrsrch");
const buttonsdiv = document.getElementById("buttonsdiv");
const filterproduct = document.getElementById("filterproduct");
const clrfltbtn = document.getElementById("clrfltbtn");
const catgbox = document.getElementById("catgbox");
const avltxt = document.getElementById("avltxt");
const catgtxt = document.getElementById("catgtxt");
const chkdlist = document.getElementById("chkdlist");
const fltrsockbx = document.getElementById("fltrsockbx");
const productcatalog = document.getElementById("productcatalog");
const prdnfltr = document.getElementById("prdnfltr");
const productcards01 = document.querySelectorAll('.productcard01');
const prodimgslots = document.querySelectorAll('.prodimgslot');
const prdhdrs = document.querySelectorAll('.prdhdr');
const prdprices = document.querySelectorAll('.prdprice');
const prdcodeandnames = document.querySelectorAll('.prdcodeandname');
const qtytxts = document.querySelectorAll('.qtytxt');
const allcats = document.getElementById("allcat");
const apprl = document.getElementById("apprl");
const accr = document.getElementById("accr");
const homdsk = document.getElementById("homdsk");
const teacard = document.getElementById("teacard");
const canvascard = document.getElementById("canvascard");
const bottlecard = document.getElementById("bottlecard");
const deskcard = document.getElementById("deskcard");
const notebookcard = document.getElementById("notebookcard");
const pouchcard = document.getElementById("pouchcard");
const sockscard = document.getElementById("sockscard");
const standcard = document.getElementById("standcard");
const removebtns = document.querySelectorAll('.removebtn');
const quantitydivs = document.querySelectorAll('.quantitydiv');
const adbuttons = document.querySelectorAll('.adbutton');
const prddescrs = document.querySelectorAll('.prddescr');
const addcrts = document.querySelectorAll('.addcrt');
const stockboxes = document.querySelectorAll('.stockbox2');
const sku01 = document.getElementById("sku01");
const sku02 = document.getElementById("sku02");
const sku03 = document.getElementById("sku03");
const sku04 = document.getElementById("sku04");
const sku05 = document.getElementById("sku05");
const sku06 = document.getElementById("sku06");
const sku07 = document.getElementById("sku07");
const sku08 = document.getElementById("sku08");
const overlayclose = document.querySelectorAll('.closesku');
const overlayclosedark = document.querySelectorAll('.closeskudark');
const close1 = document.getElementById('close-btn1');
const close1drk = document.getElementById('close-btn1-dark');
const close2 = document.getElementById('close-btn2');
const close2drk = document.getElementById('close-btn2-dark');
const close3 = document.getElementById('close-btn3');
const close3drk = document.getElementById('close-btn3-dark');
const close4 = document.getElementById('close-btn4');
const close4drk = document.getElementById('close-btn4-dark');
const close5 = document.getElementById('close-btn5');
const close5drk = document.getElementById('close-btn5-dark');
const close6 = document.getElementById('close-btn6');
const close6drk = document.getElementById('close-btn6-dark');
const close7 = document.getElementById('close-btn7');
const close7drk = document.getElementById('close-btn7-dark');
const close8 = document.getElementById('close-btn8');
const close8drk = document.getElementById('close-btn8-dark');
const productsection = document.getElementById('productsection');

darkmode.addEventListener('click', function(){
    darkmode.style.display = 'none';
    lightmode.style.display = 'block';
    navbar.style.borderBottomColor = '#384251';
    background.style.backgroundColor = '#161D27';
    header.style.color = '#F2F5F9';
    shoplink.style.color = '#B7C0CD';
    coll.style.color = '#B7C0CD';
    about.style.color = '#B7C0CD';
    menubtn.style.display = 'none';
    menubtndark.style.display = 'block';
    cartbtn.style.display = 'none';
    cartbtndark.style.display = 'block';
    srchbox.style.backgroundColor = '#354252';
    srchbox.style.borderColor = '#384251';
    srchbox.style.color = '#F2F5F9';
    fltrsrch.style.backgroundColor = '#354252';
    fltrsrch.style.borderColor = '#384251';
    fltrsrch.style.color = '#F2F5F9';
    cartnumdiv.style.backgroundColor = '#2355D6';
    cartnumber.style.color = '#8DACFF';
    herodiv.style.backgroundColor = '#354252';
    herotext.style.color = '#F2F5F9';
    smallherotxt.style.color = '#B7C0CD';
    explrbtn.style.backgroundColor = '#8DACFF';
    explrbtn.style.color = '#182230';   
    shopalltext.style.color = '#FFFFFF';
    product.style.color = '#B7C0CD';
    fltbtn.style.display = 'none';
    fltbtndrk.style.display = 'block';
    featured.style.background = 'none';
    featured.style.color = '#FFFFFF';
    featured.style.borderColor = '#384251';
    stockbox4.style.backgroundColor = '#32694D';
    stockbox4.style.color = '#E8F5ED';
    stockbox5.style.backgroundColor = '#32694D';
    stockbox5.style.color = '#E8F5ED';
    stockbox6.style.backgroundColor = '#32694D';
    stockbox6.style.color = '#E8F5ED';
    stockbox8.style.backgroundColor = '#32694D';
    stockbox8.style.color = '#E8F5ED';
    addbtns.forEach((addbtn) => {
    addbtn.style.backgroundColor = '#8DACFF';
    addbtn.style.color = '#182230';
    });
    imgslts.forEach((imgslt) => {
    imgslt.style.backgroundColor = '#354252';
    imgslt.style.color = '#8A95A3';
    imgslt.style.borderColor = '#384251';
    });
    productcardss.forEach((productcards) => {
        productcards.style.borderColor = '#384251';
    });
    prdnames.forEach((prdname) => {
        prdname.style.color = '#FFFFFF';
    });
    prices.forEach((price) => {
        price.style.color = '#FFFFFF';
    });
    prodcodes.forEach((prdcode) => {
        prdcode.style.color = '#B9C0CC';
    });
    clickmenubox.style.borderColor = '#384251';
    clickmenubox.style.backgroundColor = '#161D27';
    broshdng.style.color = '#FFFFFF';
    clsfprods.style.color = '#FFFFFF';
    clsfprods.style.borderColor = '#384251';
    prod1.classList.add('prodcatgdark');
    prod1.classList.remove('prodcatg');
    prod2.classList.add('prodcatgdark');
    prod2.classList.remove('prodcatg');
    prod3.classList.add('prodcatgdark');
    prod3.classList.remove('prodcatg');
    prod4.classList.add('prodcatgdark');
    prod4.classList.remove('prodcatg');
    prod5.classList.add('prodcatgdark');
    prod5.classList.remove('prodcatg');
    closebtndark.style.display = 'block';
    closebtn.style.display = 'none';
    filterproduct.style.backgroundColor = '#161D27';
    filterproduct.style.borderColor = '#384251';
    catgbox.style.borderColor = '#384251';
    avltxt.style.color = '#FFFFFF';
    catgtxt.style.color = '#FFFFFF';
    chkdlist.style.color = '#B9C0CC';
    fltrsockbx.style.color = '#8DACFF';
    fltrsockbx.style.backgroundColor = '#2C3B61';
    clrfltbtn.style.backgroundColor = '#161D27';
    clrfltbtn.style.color = '#FFFFFF';
    clrfltbtn.style.borderColor = '#384251';
    prdcodeandnames.forEach((prdcodeandname) => {
        prdcodeandname.style.color = '#B9C0CB';
    });
    prddescrs.forEach((prddescr) => {
        prddescr.style.color = '#B9C0CB';
    });
    addcrts.forEach((addcrt) => {
        addcrt.style.backgroundColor = '#93ABF9';
        addcrt.style.color = 'black';
    });
    stockboxes.forEach((stockbox2) => {
        stockbox2.style.backgroundColor = '#85551B';
        stockbox2.style.color = '#FCF1D6';
    });
    overlayclose.forEach((closesku) => {
        closesku.style.display = 'none';
    });
    overlayclosedark.forEach((closeskudark) => {
        closeskudark.style.display = 'block';
    });
    productcards01.forEach((productcard01) => {
        productcard01.style.backgroundColor = '#161D27';
    });
    prodimgslots.forEach((prodimgslot) => {
        prodimgslot.style.backgroundColor = '#212934';
    })
    prdhdrs.forEach((prdhdr) => {
        prdhdr.style.color = '#FFFFFF';
    });
    prdprices.forEach((prdprice) => {
        prdprice.style.color = '#FFFFFF';
    });
    qtytxts.forEach((qtytxt) =>{
        qtytxt.style.color = '#FFFFFF'
    })
    removebtns.forEach((removebtn) =>{
        removebtn.style.backgroundColor = '#161D27';
        removebtn.style.color = '#FFFFFF';
        removebtn.style.borderColor = '#637083';
    });
    quantitydivs.forEach((quantitydiv) =>{
        quantitydiv.style.backgroundColor = '#212934';
        quantitydiv.style.color = '#FFFFFF';
        quantitydiv.style.borderColor = '#637083';
    });
    adbuttons.forEach((adbutton) =>{
        adbutton.style.backgroundColor = '#161D27';
        adbutton.style.color = '#FFFFFF'; 
        adbutton.style.borderColor = '#637083';
    });
    stockbox3prods.forEach((stockbox3prod) => {
        stockbox3prod.style.backgroundColor = '#A53224';
        stockbox3prod.style.color = '#FBEDEB';
    });
    stockbox2prods.forEach((stockbox2prod) => {
        stockbox2prod.style.backgroundColor = '#85551B';
        stockbox2prod.style.color = '#FCF1D6';
    });
    stockbox7prods.forEach((stockbox7prod) => {
        stockbox7prod.style.backgroundColor = '#85551B';
        stockbox7prod.style.color = '#FCF1D6';
    });
    stockboxs.forEach((stockbox) =>{
        stockbox.style.backgroundColor = '#32694D';
        stockbox.style.color = '#E8F5ED';
    });
});

lightmode.addEventListener('click', function(){
    darkmode.style.display = 'block';
    lightmode.style.display = 'none';
    navbar.style.borderBottomColor = '#B7C0CD';
    background.style.backgroundColor = '#FFFFFF';
    header.style.color = '#182230';
    shoplink.style.color = '#637083';
    coll.style.color = '#637083';
    about.style.color = '#637083';
    menubtn.style.display = 'block';
    menubtndark.style.display = 'none';
    cartbtn.style.display = 'block';
    cartbtndark.style.display = 'none';
    srchbox.style.backgroundColor = '#F5F7FA';
    srchbox.style.borderColor = '#DDE3EB';
    srchbox.style.color = '#182230';
    fltrsrch.style.backgroundColor = '#F5F7FA';
    fltrsrch.style.borderColor = '#DDE3EB';
    fltrsrch.style.color = '#182230';
    cartnumdiv.style.backgroundColor = '#8DACFF';
    cartnumber.style.color = '#2355D6';
    herodiv.style.backgroundColor = '#F5F7FA';
    herotext.style.color = '#182230';
    smallherotxt.style.color = '#637083';
    explrbtn.style.backgroundColor = '#2355D6';
    explrbtn.style.color = '#FFFFFF';
    shopalltext.style.color = '#182230';
    product.style.color = '#637083';
    fltbtn.style.display = 'block';
    fltbtndrk.style.display = 'none';
    featured.style.backgroundColor = '#FFFFFF';
    featured.style.color = '#182230';
    featured.style.borderColor = '#B7C0CD';
    stockbox4.style.backgroundColor = '#E8F5ED';
    stockbox4.style.color = '#32694D';
    stockbox5.style.backgroundColor = '#E8F5ED';
    stockbox5.style.color = '#32694D';
    stockbox6.style.backgroundColor = '#E8F5ED';
    stockbox6.style.color = '#32694D';
    stockbox8.style.backgroundColor = '#E8F5ED';
    stockbox8.style.color = '#32694D';
    addbtns.forEach((addbtn) => {
    addbtn.style.backgroundColor = '#2355D6';
    addbtn.style.color = '#FFFFFF';
    });
    imgslts.forEach((imgslt) => {
    imgslt.style.backgroundColor = '#DDE3EB';
    imgslt.style.color = '#637083';
    imgslt.style.borderColor = '#B7C0CD';
    });
    productcardss.forEach((productcards) => {
        productcards.style.borderColor = '#B7C0CD';
    });
    prdnames.forEach((prdname) => {
        prdname.style.color = 'black';
    });
    prices.forEach((price) => {
        price.style.color = 'black';
    });
    prodcodes.forEach((prdcode) => {
        prdcode.style.color = '#637083';
    });
    clickmenubox.style.borderColor = '#B7C0CD';
    clickmenubox.style.backgroundColor = '#FFFFFF';
    broshdng.style.color = 'black';
    clsfprods.style.color = 'black';
    clsfprods.style.borderColor = '#B7C0CD';
    prod1.classList.remove('prodcatgdark');
    prod1.classList.add('prodcatg');
    prod2.classList.remove('prodcatgdark');
    prod2.classList.add('prodcatg');
    prod3.classList.remove('prodcatgdark');
    prod3.classList.add('prodcatg');
    prod4.classList.remove('prodcatgdark');
    prod4.classList.add('prodcatg');
    prod5.classList.remove('prodcatgdark');
    prod5.classList.add('prodcatg');
    closebtndark.style.display = 'none';
    closebtn.style.display = 'block';
    filterproduct.style.backgroundColor = '#FFFFFF';
    filterproduct.style.borderColor = '#B7C0CD';
    catgbox.style.borderColor = '#B7C0CD';
    avltxt.style.color = 'black';
    catgtxt.style.color = 'black';
    chkdlist.style.color = '#657081';
    fltrsockbx.style.color = '#2355D6';
    fltrsockbx.style.backgroundColor = '#93ABF9';
    clrfltbtn.style.backgroundColor = '#FFFFFF';
    clrfltbtn.style.color = 'black';
    clrfltbtn.style.borderColor = '#B7C0CD';
    prdcodeandnames.forEach((prdcodeandname) => {
        prdcodeandname.style.color = '#637083';
    });
    prddescrs.forEach((prddescr) => {
        prddescr.style.color = '#637083';
    });
    addcrts.forEach((addcrt) => {
    addcrt.style.backgroundColor = '#2355D6';
    addcrt.style.color = '#FFFFFF';
    });
    stockboxes.forEach((stockbox2) => {
        stockbox2.style.backgroundColor = '#FCF1D6';
        stockbox2.style.color = '#85551B';
    });
    overlayclose.forEach((closesku) => {
        closesku.style.display = 'block';
    });
    overlayclosedark.forEach((closeskudark) => {
        closeskudark.style.display = 'none';
    });
    productcards01.forEach((productcard01) => {
    productcard01.style.backgroundColor = '#FFFFFF';
    });
    prodimgslots.forEach((prodimgslot) => {
        prodimgslot.style.backgroundColor = '#F1F3F8';
    });
    prdhdrs.forEach((prdhdr) => {
        prdhdr.style.color = 'black';
    });
    prdprices.forEach((prdprice) => {
        prdprice.style.color = 'black';
    });
    qtytxts.forEach((qtytxt) =>{
        qtytxt.style.color = 'black'
    });
    removebtns.forEach((removebtn) =>{
        removebtn.style.backgroundColor = '#FFFFFF';
        removebtn.style.color = 'black';
        removebtn.style.borderColor = '#637083';
    });
    quantitydivs.forEach((quantitydiv) =>{
        quantitydiv.style.backgroundColor = '#F1F3F8';
        quantitydiv.style.color = 'black';
        quantitydiv.style.borderColor = '#637083';
    });
    adbuttons.forEach((adbutton) =>{
        adbutton.style.backgroundColor = '#FFFFFF';
        adbutton.style.color = 'black'; 
        adbutton.style.borderColor = '#637083';
    });
    stockbox3prods.forEach((stockbox3prod) => {
        stockbox3prod.style.backgroundColor = '#FBEDEB';
        stockbox3prod.style.color = '#A53224';
    });
    stockbox2prods.forEach((stockbox2prod) => {
        stockbox2prod.style.backgroundColor = '#FCF1D6';
        stockbox2prod.style.color = '#85551B';
    });
    stockbox7prods.forEach((stockbox7prod) => {
        stockbox7prod.style.backgroundColor = '#FCF1D6';
        stockbox7prod.style.color = '#85551B';
    });
    stockboxs.forEach((stockbox) =>{
        stockbox.style.backgroundColor = '#E8F5ED';
        stockbox.style.color = '#32694D';
    });
});

menubtn.addEventListener('click', function(){
    clickmenubox.style.display = 'flex';
});

menubtndark.addEventListener('click', function(){
    clickmenubox.style.display = 'flex';
});

closebtn.addEventListener('click', function(){
    clickmenubox.style.display = 'none';
});

closebtndark.addEventListener('click', function(){
    clickmenubox.style.display = 'none';
});

fltbtn.addEventListener('click', function(){
    buttonsdiv.style.display = 'none';
    fltrsrch.style.display = 'block';
    filterproduct.style.display = 'flex';
});

fltbtndrk.addEventListener('click', function(){
    buttonsdiv.style.display = 'none';
    fltrsrch.style.display = 'block';
    filterproduct.style.display = 'flex';
});

clrfltbtn.addEventListener('click', function(){
    buttonsdiv.style.display = 'flex';
    fltrsrch.style.display = 'none';
    filterproduct.style.display = 'none';
    productcatalog.style.gridTemplateColumns = '350px 350px 350px 350px';
    productcatalog.style.gridTemplateRows = '350px 350px';
    productcatalog.style.display = 'grid';
    prdnfltr.style.marginLeft = '0%';
    canvascard.style.display = 'flex';
    standcard.style.display = 'flex';
    pouchcard.style.display = 'flex';
    sockscard.style.display = 'flex';
    teacard.style.display = 'flex';
    bottlecard.style.display = 'flex';
    deskcard.style.display = 'flex';
    notebookcard.style.display = 'flex';
});

fltbtn.addEventListener('click', function(){
    productcatalog.style.gridTemplateColumns = '350px 350px 350px';
    productcatalog.style.gridTemplateRows = '350px 350px 350px';
    productcatalog.style.display = 'none';
    prdnfltr.style.marginLeft = '5%';
    filterproduct.style.width = '400px';
});

fltbtndrk.addEventListener('click', function(){
    productcatalog.style.gridTemplateColumns = '350px 350px 350px';
    productcatalog.style.gridTemplateRows = '350px 350px 350px';
    productcatalog.style.display = 'none';
    prdnfltr.style.marginLeft = '5%';
    filterproduct.style.width = '400px';
});

/* all products */

allcats.addEventListener('click', function(){
    productcatalog.style.gridTemplateColumns = '350px 350px 350px';
    productcatalog.style.gridTemplateRows = '350px 350px 350px';
    productcatalog.style.display = 'grid';
    prdnfltr.style.marginLeft = '5%';
    canvascard.style.display = 'flex';
    standcard.style.display = 'flex';
    pouchcard.style.display = 'flex';
    sockscard.style.display = 'flex';
    teacard.style.display = 'flex';
    bottlecard.style.display = 'none';
    deskcard.style.display = 'flex';
    notebookcard.style.display = 'flex';
    document.getElementById("apprlcatg").checked = false;
    document.getElementById("accrcatg").checked = false;
    document.getElementById("homdskcatg").checked = false;
});

/* Apparel (warm socks) */

apprl.addEventListener('click', function(){
    productcatalog.style.gridTemplateColumns = '350px 350px 350px';
    productcatalog.style.gridTemplateRows = '350px 350px 350px';
    productcatalog.style.display = 'grid';
    prdnfltr.style.marginLeft = '5%';
    canvascard.style.display = 'none';
    standcard.style.display = 'none';
    pouchcard.style.display = 'none';
    sockscard.style.display = 'flex';
    teacard.style.display = 'none';
    bottlecard.style.display = 'none';
    deskcard.style.display = 'none';
    notebookcard.style.display = 'none';
    document.getElementById("inputcatg").checked = false;
    document.getElementById("accrcatg").checked = false;
    document.getElementById("homdskcatg").checked = false;
});

/* Accessories (Canvas tote, Phone stand, Travel Pouch) */

accr.addEventListener('click', function(){
    productcatalog.style.gridTemplateColumns = '350px 350px 350px';
    productcatalog.style.gridTemplateRows = '350px 350px 350px';
    productcatalog.style.display = 'grid';
    prdnfltr.style.marginLeft = '5%';
    canvascard.style.display = 'flex';
    standcard.style.display = 'flex';
    pouchcard.style.display = 'flex';
    sockscard.style.display = 'none';
    teacard.style.display = 'none';
    bottlecard.style.display = 'none';
    deskcard.style.display = 'none';
    notebookcard.style.display = 'none';
    document.getElementById("inputcatg").checked = false;
    document.getElementById("apprlcatg").checked = false;
    document.getElementById("homdskcatg").checked = false;
});

/* Home & desk (Tea, Steel Bottle, Desk Organizer, Notebook Set) */

homdsk.addEventListener('click', function(){
    productcatalog.style.gridTemplateColumns = '350px 350px 350px';
    productcatalog.style.gridTemplateRows = '350px 350px 350px';
    productcatalog.style.display = 'grid';
    prdnfltr.style.marginLeft = '5%';
    canvascard.style.display = 'none';
    standcard.style.display = 'none';
    pouchcard.style.display = 'none';
    sockscard.style.display = 'none';
    teacard.style.display = 'flex';
    bottlecard.style.display = 'none';
    deskcard.style.display = 'flex';
    notebookcard.style.display = 'flex';
    document.getElementById("inputcatg").checked = false;
    document.getElementById("apprlcatg").checked = false;
    document.getElementById("accrcatg").checked = false;
});

/* open product overlays */

teacard.addEventListener('click', function(){
    sku02.style.display = 'flex';
});

canvascard.addEventListener('click', function(){
    sku01.style.display = 'flex';
});

bottlecard.addEventListener('click', function(){
    sku03.style.display = 'flex';
});

deskcard.addEventListener('click', function(){
    sku04.style.display = 'flex';
});

notebookcard.addEventListener('click', function(){
    sku05.style.display = 'flex';
});

pouchcard.addEventListener('click', function(){
    sku06.style.display = 'flex';
});

sockscard.addEventListener('click', function(){
    sku07.style.display = 'flex';
});

standcard.addEventListener('click', function(){
    sku08.style.display = 'flex';
});

/* ends here */



/* close the product overlay */

close1.addEventListener('click', function(){
    sku01.style.display = 'none';
});

close1drk.addEventListener('click', function(){
    sku01.style.display = 'none';
});

close2.addEventListener('click', function(){
    sku02.style.display = 'none';
});

close2drk.addEventListener('click', function(){
    sku02.style.display = 'none';
});

close3.addEventListener('click', function(){
    sku03.style.display = 'none';
});

close3drk.addEventListener('click', function(){
    sku03.style.display = 'none';
});

close4.addEventListener('click', function(){
    sku04.style.display = 'none';
});

close4drk.addEventListener('click', function(){
    sku04.style.display = 'none';
});

close5.addEventListener('click', function(){
    sku05.style.display = 'none';
});

close5drk.addEventListener('click', function(){
    sku05.style.display = 'none';
});

close6.addEventListener('click', function(){
    sku06.style.display = 'none';
});

close6drk.addEventListener('click', function(){
    sku06.style.display = 'none';
});

close7.addEventListener('click', function(){
    sku07.style.display = 'none';
});

close7drk.addEventListener('click', function(){
    sku07.style.display = 'none';
});

close8.addEventListener('click', function(){
    sku08.style.display = 'none';
});

close8drk.addEventListener('click', function(){
    sku08.style.display = 'none';
});

/* ends ------------------------- here */

shoplink.addEventListener('click', function(){
    const targetsection = document.getElementById('productsection');

    if(targetsection) {
        targetsection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

})

