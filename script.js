document.addEventListener(('DOMContentLoaded'),()=>{
    let btn = document.querySelector('.menu-icon>img');
    let container = document.querySelector('.mobile-menu');
    let body = document.querySelector('body');
    let inputChecked = document.querySelector('.toggle-btn>input');
    let span = document.querySelector('.toggle-btn>span');    
    let svg = document.querySelector('.toggle-btn>svg path');
    let btnModal = document.querySelector('.container button');
    let modal = document.querySelector('.open-modal');
    let containerOverlay = document.querySelector('.overlay-page');
    let allcheckedBtns = document.querySelectorAll('input[type="radio"]');
    let allContainers = document.querySelectorAll('.pledge-section');
    let toastCloseBtn = document.querySelector('.toast-modal .btn-primary');
    let toastContainer = document.querySelector('.toast-modal');

    let allBtns = document.querySelectorAll('.price-container .btn-primary');
    allBtns.forEach((btn)=>{
        btn.addEventListener(('click'),()=>{
            submitForm(btn);
        })
    })
    function submitForm(butonas)
    {
        let input = butonas.parentElement.querySelector('input');
        let value = Number(input.value);  
        let leftUsers = butonas.closest('.box-area').querySelector('.span-lead');             
        switch(butonas.dataset.sum)
        {
            case "0":
                if(value >0)
                {
                    cleanContainers(butonas);
                    incrementByOne();
                    incrementSum(value);
                    inputChecked.checked = true;
                    checkInput();
                }
                else{
                    window.alert('Please introduce a value higher than 0')
                }
                break;
            case "25":
                if(value >=25)
                {
                    cleanContainers(butonas);
                    incrementByOne();
                    decreaseByOne(leftUsers);
                    incrementSum(value);
                    inputChecked.checked = true;
                    checkInput();
                }
                else{
                     window.alert('Please introduce a value of at least 25$')
                }
                break;
            case "75":
                if(value >=75)
                {
                cleanContainers(butonas);
                incrementByOne();
                decreaseByOne(leftUsers);
                incrementSum(value);
                inputChecked.checked = true;
                checkInput();
                }
                else{
                window.alert('Please introduce a value of at least 75$')
                }
                break;
            case "100":
                if(value >=100)
                {
                cleanContainers(butonas);
                incrementByOne();
                incrementSum(value);
                decreaseByOne(leftUsers);
                inputChecked.checked = true;
                checkInput();
                }
                else{
                window.alert('Please introduce a value of at least 100$');
                }
                break;
            default :
                window.alert ('Please introduce a valid value!');
                break;
        }        
    }
    function decreaseByOne(users)
    {
        let numberOfusers = Number(users.innerHTML);
        numberOfusers = numberOfusers -1;
        users.innerHTML = numberOfusers;
    }
    function incrementSum(valoare)
    {
        let paragraphSum = document.querySelector('#sum');
        let Sum = Number(paragraphSum.innerHTML.replace(/\D/g, ''));
        let progressBar = document.querySelector('progress');
        Sum += valoare;
        progressBar.value = Sum;
        paragraphSum.innerHTML = '$' + Sum.toLocaleString('de-DE');
    }
    function cleanContainers(button)
    {
        let input = button.parentElement.querySelector('input');
        toastContainer.classList.remove('hidden');
        modal.classList.add('hidden');
        containerOverlay.classList.remove('hidden');
        input.value = '';
    }
    function incrementByOne()
    {
        let backers = document.querySelector('#backer');
        let numberOfBackers = Number(backers.innerText.replace(/\D/g, ''));
        numberOfBackers += 1;
        backers.innerHTML = numberOfBackers.toLocaleString('de-DE');
    }
    allcheckedBtns.forEach((btn)=>{
        btn.addEventListener(('change'),()=>{
            if(btn.checked)
            {
                allContainers.forEach((alls)=>alls.classList.add('hidden'));  
                              
                let uniqueContainer = btn.parentElement.parentElement.querySelector('.pledge-section');                               
                uniqueContainer.classList.remove('hidden');
            }
        })
    })
    toastCloseBtn.addEventListener(('click'),()=>{
        toastContainer.classList.add('hidden');
        hideScrolls();
    })
    btnModal.addEventListener(('click'),()=>{
        modal.classList.remove('hidden');
        showScrolls();
    })    
    let modalCloseBtn = document.querySelector('.modal-header img');
    modalCloseBtn.addEventListener(('click'),()=>{
        modal.classList.add('hidden');
        if(container.classList.contains('hidden')!==false)
        {
            body.classList.remove('scrollable');
        }
        containerOverlay.classList.add('hidden');
    })
    inputChecked.addEventListener(('change'),()=>{
        checkInput();
    })  
    
    function checkInput()
    {
          if(inputChecked.checked)
        {
            span.innerHTML = 'Bookmarked';
            svg.style.fill='var(--white)';
        }
        else{
            span.innerHTML = 'Bookmark'
            svg.style.fill='#7a7a7a';
        }
    }

    let imgLists = [
        {src:'images/icon-hamburger.svg', alt:'Icon with the hamburger menu'},
        {src:'images/icon-close-menu.svg', alt:'Icon with the close menu'}
    ];
    btn.addEventListener(('click'),()=>{
    container.classList.toggle('hidden');
    body.classList.toggle('scrollable');
    containerOverlay.classList.toggle('hidden');
    if(container.classList.contains('hidden') === true)
    {
        btn.src = imgLists[0].src;
        btn.alt = imgLists[0].alt;
    }
    else{
        btn.src = imgLists[1].src;
        btn.alt = imgLists[1].alt;
        btn.classList.toggle('relativeIcon');
    }
    })
    window.addEventListener(('resize'),()=>{
        if(window.innerWidth >=800)
        {
            container.classList.add('hidden');
            hideScrolls();
            modal.classList.add('hidden');
        }
        if(window.innerWidth <=750)
        {
            btn.src = imgLists[0].src;
            btn.alt = imgLists[0].alt;
            containerOverlay.classList.add('hidden');
            modal.classList.add('hidden');
        }
    })
    function hideScrolls()
    {
        containerOverlay.classList.add('hidden');
        body.classList.remove('scrollable');
    }
    function showScrolls()
    {
        body.classList.add('scrollable');
        containerOverlay.classList.remove('hidden');
    }
})