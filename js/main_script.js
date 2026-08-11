document.addEventListener("DOMContentLoaded", init_system);

function save(form_id)
{
    var my_frm = document.getElementById(form_id);
    
        //var myModal = document.getElementById("savemodal");
        //var modal_hide = bootstrap.Modal.getInstance(myModal);
        //console.log(modal_hide);

        //console.log(my_frm);
        setTimeout(() => 
        {
            //console.log("save fire");
            my_frm.submit();
            
            //modal_hide.toggle();
            
        }, 1000)
    
    
}

function restore(form_id)
{
    if(confirm("Restore Data will be erase all you switch data setup.\nDo you really want to restore data ? "))
    {
        var my_frm = document.getElementById(form_id);
    
        // var myModal = document.getElementById("restore_modal");
        // var modal_hide = bootstrap.Modal.getInstance(myModal);
        var myModal = document.getElementById("restore_modal");
        var modal_hide = bootstrap.Modal.getInstance(myModal);
        //var myModal = new bootstrap.Modal(document.getElementById('restore_modal'));
        //console.log(myModal);
        
        //modal_hide.toggle();

        //console.log(my_frm);
        setTimeout(() => 
        {
            //console.log("save fire");
            my_frm.submit();
            modal_hide.toggle();
            
            //modal_hide.toggle();
            
        }, 2000)
    }
}

function load_exp(id)
{
    var myModal = document.getElementById("load_modal");
    var modal_hide = bootstrap.Modal.getInstance(myModal);
    console.log(modal_hide);

    //console.log(my_frm);
    setTimeout(() => 
    {
        //console.log("save fire");
        //my_frm.submit();
            
        modal_hide.toggle();
        fetch('http://pigman.local/exp_value_api',
        {
                method: 'GET',
                headers:
                {
                    'Accept': 'application/json',
                },
        })
        .then(function (response) {
                // The API call was successful!
                return response.json();
        })
        .then(function (json) {
                // This is the JSON from our response

                document.getElementById("lbl_" + id).innerText = json["exp_value"];
                document.getElementById(id).value = json["exp_value"];
        })
        .catch(function (error) {
                // There was an error
                console.warn(error);
        });
            
    }, 1000)

}

function load_switch(form_id)
{

    //var my_frm = document.getElementById(form_id);
    
    var myModal = document.getElementById("load_modal");
    var modal_hide = bootstrap.Modal.getInstance(myModal);
    console.log(modal_hide);

    //console.log(my_frm);
    setTimeout(() => 
    {
        //console.log("save fire");
        //my_frm.submit();
            
        modal_hide.toggle();
        //var bank_no = document.getElementById("ddl_bank").value;
        var e = document.getElementById("ddl_bank");
        var value = e.options[e.selectedIndex].value;

        let url = "main_page.html?bank_no=" + value;

        //alert(url);
        window.location = url;
            
    }, 1000)

    
}

function init_system() 
{
    //var data_r;
    const searchParams = new URLSearchParams(window.location.search);
    
    if(searchParams.has("bank_no"))
    {
        var bank_no = searchParams.get("bank_no");

        document.getElementById("bank_no").value = bank_no;

        fetch('http://pigman.local/main_api?bank_no=' + bank_no,
        {
            method: 'GET',
            headers:
            {
                'Accept': 'application/json',
            },
        })
        .then(function (response) {
            // The API call was successful!
            return response.json();
        })
        .then(function (json) 
        {
            // This is the JSON from our response
            
            //init_exp_dd(json);
            init_bank_data(json);
            init_sw_color(json);
            init_exp_value(json);
            init_unit_mode(json);
        })
        .catch(function (error) {
            // There was an error
            console.warn(error);
        }); 
        
        document.getElementById("ddl_bank").value = bank_no;
        init_switch(bank_no);
    }
}

function init_switch(p_bank_no)
{
    for(let i=0;i<4;i++)
    {
        var sw_element = document.getElementById("sw_" + (parseInt(i) + 1) );
        sw_element.setAttribute("href", "switch_page.html?sw=" + i + "&bank_no=" + p_bank_no);
    }
}

function init_bank_data(data)
{
    console.log("Bank#" + data["bank_no"]);
    console.log("Bank Name#" + data["bank_name"]);
    document.getElementById("txt_bank_name").value = data["bank_name"];
    document.getElementById("bank_no").value = data["bank_no"];
}

function init_exp_value(data)
{
    console.log("EXP MIN#" + data["exp_min"]);
    console.log("EXP MAX#" + data["exp_max"]);
    document.getElementById("lbl_exp_min").innerText = data["exp_min"];
    document.getElementById("exp_min").value = data["exp_min"];
    document.getElementById("lbl_exp_max").innerText = data["exp_max"];
    document.getElementById("exp_max").value = data["exp_max"];
}

function init_unit_mode(data) 
{
    //const searchParams = new URLSearchParams(window.location.search);

    console.log("Unit Mode ID : " + data["unit_mode_id"]);
    document.getElementById("unit_mode").value = data["unit_mode_id"];
}

function init_sw_color(data)
{
    for(let i = 1; i<=4;i++)
    {
        var switch_element = document.getElementById("sw_" + i);

        //const searchParams = new URLSearchParams(window.location.search);
        console.log("Switch#" + i + " Color : " + data.sw_color[i-1]["code"]);
        switch_element.style.backgroundColor = data.sw_color[i-1]["code"];
    }
}

function update_redirect()
{
    var bank_no = document.getElementById("bank_no").value;
    let url = "update_page.html?bank_no=" + bank_no;
    window.location = url;
}

