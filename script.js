//Just to note that none of this code was created with intent to work, its mearly a proof of concept for the project.
//this is the general idea fro the objects and how they will interact with each other.


//studentObject
const student ={
StudentID:'s00${studentIDmodifier}',
 FName:"",
 LName:"",
 DOB:"",
 PhoneNo:"",
 Email:"",
 CourseID:"",
 GPA:"",


  //regeristration function to see if everything is working 
 Register:() =>{
    //creating a var and cheking if the ids are registered
    //outputting a boolean if they are registered 
        const isRegistered = StudentID != null && FName != null  && LName != null ;
        console.log(isRegistered ? 'Student is registered' : 'Student isnt registered');
        return !!isRegistered;
    },
 //inside of the student object we have several functions 
 SendNotifications:(notification) =>{if(student.Register())
    {
        console.log(notification);
    }
    },
//studentSending message not to themselves though
 SendMessage:(message) =>{if(student.StudentID != this.StudentID)
        console.log(message);
    },
//recieving notifications -- passing in another students message and revieving a message 
 RecieveNotifications:() =>{
    if(student.StudentID != this.StudentID)
        student.SendMessage();
    },
    //studentRecieving assingmetns 
 RecieveAssingments:() =>{
    const isRegistered = student.Register() && CourseID && !Assingment.SubmitAssingment();//constructing a boolean

    isRegistered  ? RecieveNotifications() : console.log('Student cant recive assinment');//student cant recive assinments if they 
    //arent registerted or they have already submitted it
    },


};

//lecturer Object
const lecturer ={
lecturerID:"",
 FName:"",
 LName:"",
 DOB:"",
 PhoneNo:"",
 Email:"",
 Title:"",
 //lack of checking here as a lectuerer wouldnt be as assingned compared to students. 
 SendNotifications:(message) =>{console.log(message)},
 //recieving a message from a student 
 SendMessage:(Message,StudentID) =>{console.log(Message,StudentID)},

   //regeristration function to see if everything is working 
 Register:() =>{
    //outputting a boolean if they are registered 
        const isRegistered = lecturerID != null && FName != null  && LName != null ;
        console.log(isRegistered ? 'Student is registered' : 'Student isnt registered');
        return !!isRegistered;
    },
    //sending a notification when an assinment is set. 
 GiveAssingment:(assingmentID,CourseID) =>{
    console.log(SendNotifications(assingmentID,CourseID))
 }
};


//Courses
const Courses={
    CourseID:"",
    CourseName:"",
    Level:"",
    SDate:DateTime.Now(),
    EDate:DateTime.Now() + 4*365,//for a 4 year course
};
//assingment 
const Assingment ={
    AssingmentID:"",
    SubmissionDate:"",
    //cheking if the student is registrered, the assinment id is correct and if the submission date is working 
SubmitAssingment:(assinmentNo)=>{
const CanSubmit = student.Register() && AssingmentID == assinmentNo && SubmissionDate > DateTime.Now();
console.log(CanSubmit? 'Thank you for submitting':'Youve gone past the due date');
},
//sending notifications aboutn the assinment
 SendNotifications:(notification) =>{
        console.log(notification);
    }
};
//Classes 
const Classes={
    ClassID:"",
    ClassTime:DateTime.Now(),
    Location:"",
    Attendace:"",
    Grade:"",
    LecturerID:"",
    //function to register for a class
    RegisterClass:(StudentID,ClassID) =>{
        if(student.Register()){
            console.log('Student ' + StudentID + ' registered for class ' + ClassID);
        }else{
            console.log('Student ' + StudentID + ' could not register for class ' + ClassID);
        }
    },
    //setting up a timetable for classes
    TimeTable:(ClassID,ClassTime,Location) =>{
        console.log('Class ' + ClassID + ' at ' + ClassTime + ' in ' + Location);
    },
    //setting up events for classes
    SetEvent:(eventName,DateTime,Location) =>{
        console.log('Event ' + eventName + ' at ' + DateTime + ' in ' + Location);
    },//Sending notifications about classes
    SendNotifications:(ClassTime, Location,ClassID) =>{
        let notification = ClassTime - 15;
        //some basic logic to see if the class time is starting or there is none
        console.log(ClassTime? 'Class ' + ClassID + ' is starting soon at ' + Location : 'No upcoming classes');
    },
    //checking if there is an assinment thats not uploaded for a class
    ClassAssingments:(ClassID,AssingmentID) =>{
        let notification = classID && AssingmentID && !Assingment.SubmitAssingment();
        console.log(notification ? 'New assingment for class ' + ClassID : 'No new assingments');
    }
};
//Chat object
const Chat={
    chatID:"",
    participant1:StudentID || lecturerID,
    participant2:StudentID || lecturerID,
    moderator:"",
    DateTIme:DateTime.Now(),
    Roles:"Moderator, participant, etc",

         //creating a listbox in which the chat can form
    CreateChat:(participant1,participant2,chatID,DateTIme)=>{
         SendNotifications(participant2 + ' Created chat with ' + participant1);
         SendNotifications(participant1 + ' Created chat with ' + participant2);
         
         //creating a sudo listbox 
         let chat=listBox.createElement('li');
         chat.textContent= chatID + ' ' + DateTIme;
         listBox.appendChild(chat);
    },
    SendNotifications:(participant1,participant2) =>{
        //passing notificaitons between chats if they exsist
     if(participant1.SendMessage()) {
        console.log(participant1 + ' sent message to ' + participant2);
     }else if(participant2.SendMessage()){
        console.log(participant2 + ' sent message to ' + participant1);
        }else{
        participant1,participant2.SendMessage();
     }
    }
};
const Scociety={
    societyID:"",
    societyName:"",
    ParticipantID:"",
    LecturerID:"",
    chatID:"",
    //creating a group chat for a society
    CreateGroupChat:(societyID,chatID,ParticipantID,LecturerID) =>{
        console.log('Group chat ' + chatID + ' created for society ' + societyID + ' with participant ' + ParticipantID + ' and lecturer ' + LecturerID);
    },
    //sending a notification to society members
    SendNotifications:(notification) =>{
        console.log(notification);
    },
    //sending a message to society members
    SendMessage:(message) =>{console.log(message);
    },
      //registering for a society
    RegisterSociety:(ParticipantID,societyID) =>{
        if(ParticipantID != null && societyID != null){
            console.log('Participant ' + ParticipantID + ' registered for society ' + societyID);
        }else{
            console.log('Participant ' + ParticipantID + ' could not register for society ' + societyID);
        }
    },
};