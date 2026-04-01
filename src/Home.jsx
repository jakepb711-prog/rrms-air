export default function Home() {
return (
<>
<div style={{position:"relative",height:"100vh"}}>
<img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
style={{position:"absolute",width:"100%",height:"100%",objectFit:"cover",filter:"brightness(0.5)"}}/>
<div style={{position:"relative",zIndex:2,maxWidth:"1200px",margin:"0 auto",padding:"100px 20px"}}>
<h1>Same-Day Medical <span style={{color:"red"}}>Air Repatriation</span></h1>
<p>When others take days, we deploy within hours.</p>
</div>
</div>
<div style={{background:"red",padding:"60px",textAlign:"center"}}>
<h2>Time Critical? We're Ready Now.</h2>
<p>07367856173</p>
<p>0117 332 1201</p>
<p>operations@rrms-ambulance.net</p>
</div>
</>
);
}