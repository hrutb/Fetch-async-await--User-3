let userUrl = `https://jsonplaceholder.typicode.com/users`;



const nameControl= document.getElementById('name'); 
const emailControl= document.getElementById('email'); 
const usernameControl= document.getElementById('username');
const phoneControl= document.getElementById('phone'); 



const addUser= document.getElementById('addUser');
const updateUser= document.getElementById('updateUser');

const userForm = document.getElementById('userForm'); 
const userContainer = document.getElementById('userContainer'); 

const spinner = document.getElementById('spinner');

let userArr= [];

function snckbar(msg,icon){ 
      swal.fire({ 
              title:msg,
              icon:icon,
              timer:3000
      })
}


async function fetchUser(){ 
    
  spinner.classList.remove('d-none');
      try{ 
   
        let response = await fetch(userUrl,{ 
                    method:'GET',
                    headers:{ 
                         'content-type':'application/json',
                          Auth:'Get token from'
                         }  
                   })
             
            let users = await response.json();

              userArr = users;
              createCards(userArr.reverse());

        }catch(err){ 

            snckbar(err,'error')
        }finally{ 
         spinner.classList.add('d-none')
        }
 
  }

  fetchUser();


 function createCards(arr){ 
        let res =`` ;
  arr.forEach((ele,i)=>{ 
         res += `<tr id=${ele.id}>
                    <td>${arr.length-i}</td>
                    <td>${ele.name}</td>
                    <td>${ele.username}</td>
                    <td>${ele.email}</td>
                    <td>${ele.phone}</td>
                    <td><i onclick="onEdit(this)" class="fa-solid fa-pen-to-square text-success"></i></td>
                    <td><i onclick="onRemove(this)" class="fa-solid fa-trash text-danger "></i></td>
                </tr>`
  }); 

  userContainer.innerHTML= res;
 }  



 


async function onSubmit(eve){
       eve.preventDefault();
       
       
 let newObj ={ 
          name:nameControl.value ,
          email:emailControl.value ,
          username:usernameControl.value ,
          phone:phoneControl.value ,
     
        }
     
        userArr.push(newObj);
    
     try{ 
        let response = await fetch(userUrl,{ 
                       method:'POST',
                       headers:{ 
                         'content-type':'appliication/json',
                          Auth:'Get token from'
                        },
                        body:json.stringify(body)  
             });

          let user = await response.json();
          
          createSingleCard(newObj); 
          snackbar('New user added ','success');
        }catch(err){ 
            snckbar(err,'error')
     
        }finally{ 
            spinner.classList.add('d-none')
        }
    }


function  createSingleCard(newObj){ 

        let tr =document.createElement('tr');
            tr.id = newObj.id;
            tr.innerHTML =` <td>${i+1}</td>
                            <td>${ele.name}</td>
                            <td>${ele.username}</td>
                            <td>${ele.email}</td>
                            <td>${ele.contact}</td>
                            <td><i onclick="onEdit(this)" class="fa-solid fa-pen-to-square text-success"></i></td>
                            <td><i onclick="onRemove(this)" class="fa-solid fa-trash text-danger "></i></td>`
          
            userContainer.prepend(tr);
       
}



async function onRemove(ele){
  
         let removeId = ele.closest('tr').id;
         let removeUrl = `${userUrl}/${removeId}`;

    try{ 

       let response = await fetch(userUrl,{ 
                            method:'DELETE',
                            headers:{ 
                               'content-type':'application/json',
                                Autth:'Get token'     
                            }
                      })
      let result =await  Swal.fire({
                            title: "Are you sure?",
                            text: "You won't be able to revert this!",
                            icon: "warning",
                            showCancelButton: true,
                            confirmButtonColor: "#3085d6",
                            cancelButtonColor: "#d33",
                            confirmButtonText: "Yes, delete it!"
                 }) 
         if(result.isConfirmed){ 
               document.getElementById(removeId).remove();
               snckbar('delete successfully', 'success');
            }
      let alltr = document.querySelectorAll('#userContainer tr'); 
          alltr.forEach((ele,i)=>{ 
                  ele.firstElementChild.innerHTML=alltr.length-i            
               }) 

     }catch(err){ 
         snckbar(err,'error');
    
    }finally{ 
         spinner.classList.add('d-none');
      }
   

}


function onEdit(ele){ 
    let editId= ele.closest('tr').id;
     localStorage.setItem('editId', editId);
    let editObj= userArr.find(ele=>ele.id==editId);
 
        nameControl.value= editObj.name ; 
        usernameControl.value= editObj.username ; 
        emailControl.value= editObj.email ; 
        phoneControl.value= editObj.phone ; 
   
        addUser.classList.add('d-none');
        updateUser.classList.remove('d-none');

        window.scrollTo({top:0,behavior:'smooth'});
    }


async function  onUpdate(){ 
        let updateId= localStorage.getItem('editId');

        let updateUrl  =`${userUrl}/${updateId}`;

        let updateObj= { 
               name:nameControl.value ,
               email:emailControl.value ,
               username:usernameControl.value ,
               phone:phoneControl.value 
           }

         try{ 
              let response  = await fetch(userUrl,{ 
                        method:'PATCH',
                        headers:{ 
                            'content-type':'application/json',
                             Auth:'Get token from' 
                        },
                        body:JSON.stringify(updateObj)
                   })   
           let tr  = document.getElementById(updateId);
               tr.innerHTML =`<td>${userArr.length}</td>
                              <td>${updateObj.name}</td>
                              <td>${updateObj.username}</td>
                              <td>${updateObj.email}</td>
                              <td>${updateObj.contact}</td>
                              <td><i onclick="onEdit(this)" class="fa-solid fa-pen-to-square text-success"></i></td>
                              <td><i onclick="onRemove(this)" class="fa-solid fa-trash text-danger "></i></td>`
            
                    addUser.classList.remove('d-none');
                    updateUser.classList.add('d-none');

                    tr.scrollIntoView({block:'center',behavior:'smooth'});
                    
                    snckbar('updated successfully', 'success');
                    
          }  
        catch(err){ 
            snckbar(err,'error');  

       }finally{ 
            spinner.classList.add('d-none');
          } 
        
} 





 userForm.addEventListener('submit', onSubmit);
 updateUser.addEventListener('click', onUpdate);