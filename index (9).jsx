// import React from 'react';
// import ReactDOM from 'react-dom';

// class Student extends React.Component{
//   constructor(props){
//     super(props)
    
//     this.state = {
//       name : 'Avyukt',
//       grade : 8 ,
//       colour : 'Red',
//       subject : 'Robotics'
      
//     };
//   }
  
//   render(){
//     return(
//       <div>
//         <h1>
//           student details
//         </h1>
//         <p>
//           My name is {this.state.name}
//         </p>
//         <p>
//           My grade is {this.state.grade}
//         </p>
//         <p>
//           My fav colour is {this.state.colour}
//         </p>
//         <p>
//           My fav subject is {this.state.subject}
//         </p>
//       </div>
//       );
      
// }
// }

// ReactDOM.render(<Student/>,document.getElementById('root'))



// activity 2



import React from 'react';
import ReactDOM from 'react-dom';

class Student extends React.Component{
  constructor(props){
    super(props)
    
    this.state = {
      name : 'Avyukt',
      grade : 8 ,
      colour : 'Red',
      subject : 'Robotics'
      
    };
  }
  
  favColour = () => {
    this.setState({colour : 'gold'});
  }
  
  render(){
    return(
      <div>
        <h1>
          student details
        </h1>
        <p>
          My name is {this.state.name}
        </p>
        <p>
          My grade is {this.state.grade}
        </p>
        <p>
          My fav colour is {this.state.colour}
        </p>
        <p>
          My fav subject is {this.state.subject}
        </p>
        
        <button type = 'button' onClick = {this.favColour}>
          click me
        </button>
        
      </div>
      );
      
}
}

ReactDOM.render(<Student/>,document.getElementById('root'))
