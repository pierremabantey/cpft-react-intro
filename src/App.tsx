  //exo 1
  const teacherName: string = "Monsieur Joseph";

  //exo 2
interface course {
  id :number;
  title :string;
  duration:string;
  level:string;
};
const courses : course []=[
{
  id :1,
  title :'react',
  duration:'1 heure',
  level:'debutant ',
},
{
  id :2,
  title :'html / css',
  duration:'2 heures',
  level:'anvancé'
},
{
  id :3,
  title:'typescript',
  duration:'30 minute',
  level:'expert'
},
{
  id :4,
  title : 'lavavel',
  duration:'3 heures',
  level:'tres avancé',
},
]

// exo 3
const formations:string []=['HTML/CSS','JavaScript' ,'TypeScript' , 'React' , 'Laravel', ]

// exo 4

interface product {

  id :number;

  name :string;

  price :number;

  quantity :number;



};

const products:product[]=[

 {

  id :1,

  name :'bombom',

  price :25,

  quantity :10

 }

,

 {

  id :2,

  name :'cube',

  price :1200,

  quantity :9

 }

,

 {

  id :3,

  name :'pain',

  price :100,

  quantity :57

 }

,

 {

  id :4,

  name :'vivalait',

  price :50,

  quantity :40

 }

,

 {

  id :5,

  name :'pagnes tigan',

  price :1800,

  quantity :23

 }

,

 {

  id :6,

  name :'biscuit lausane ',

  price :150 ,

  quantity :5

 }

]
//xbet
interface xbet{
  id :number,
  name:string,
  depot :number,
  retrait :boolean,

} const xbetapp:xbet[]=[
  {
  id :1164018947,
  name:'youth pierrot ',
  depot :3000,
  retrait :true,

}
]

//cpft
interface cpft{
  id :number,
  firstname:string,
  lastname:string,
  age:number,
  level:string,
  email:string,
  isactvive:boolean
}
const cpfts:cpft[]=[
  {
  id :1,
  firstname:'pierre',
  lastname:'MABANTEY',
  age:21,
  level:'intermediere',
  email:'pierremabantey@gmail.com',
  isactvive :true
}
]

function App (){

 
  return(
    <div>
    <h1>exo1</h1>
    <p>Formateur :{teacherName}</p>

    <h2> exo2</h2>
      <hr /> 
 
      <h3>cours </h3> 
 
      {courses.map((course) => ( 
        <div key={course.id}> 
      
          <p>id : {course.id} </p> 
          <p>title : {course.title}</p> 
          <p>duration : {course.duration }</p> 
 <p>level : {course.level}</p>
          <hr /> 
        </div> 
      ))} 

<h3> exo3</h3>

{formations.map((formations , index)=>(

  <div key={index}>

    {formations}

    </div>

))}

  <h4> exo4</h4> 
 
      <hr /> 
 
      <h3>total de chaque produit</h3> 
 
      {products.map((product) => ( 
        <div key={product.id}>

          <p>id : {product.id} </p> 
          <p>nom : {product.name}</p> 
          <p>prix : {product.price}</p> 
          <p>quantité : {product.quantity}</p> 
          <p>total des produits  : {product.quantity * product.price}</p> 
 
          <hr /> 
        </div> 
      ))}
      <h5> xbet</h5>
        <ul> 
        {xbetapp.map((xbet) => ( 
          <li key={xbet.id}> 
            <p>id : {xbet.id} </p>
            <p>nom :{xbet.name}</p> 
            <p>depot:{xbet.depot}</p>  
            <p> retrait ? : {xbet.retrait ? "oui" : "non"}</p> 
    

          </li> 
        ))} 
      </ul>
      <h6> cpft </h6>
       <ul> 
        {cpfts.map((cpft) => ( 
          <li key={cpft.id}> 
            <p>id : {cpft.id} </p>
            <p>prenom : {cpft.firstname}</p> 
            <p>nom : {cpft.lastname}</p>
            <p>age : {cpft.age}</p>  
            <p>niveau: {cpft.level}</p>    
            <p> isactive : {cpft.isactvive ? "actif" : "inactif"}</p> 
    

          </li> 
        ))} 
      </ul>
      
       
    </div>
  
  ) 
}export default App


