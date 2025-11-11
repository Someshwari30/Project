gsap.from(".nav",{
    duration:1.5,
    delay:1,
    opacity:0,
    stagger:0.5,
    scale:0.5
})
gsap.from(".top",{
    duration:1.5,
    delay:1,
    opacity:0,
    scale:0.5
})
gsap.from("#about",{
    duration:1.5,
    delay:4,
    opacity:0,
    x:200,
    scrollTrigger:1.5
})
gsap.from("#menu",{
    duration:1.5,
    delay:6,
    opacity:0,
    x:-400,
    scrollTrigger:1.5
})
gsap.from(".third",{
    duration:1.5,
    delay:8,
    opacity:0,
    y:200,
})
gsap.from(".parent *",{
    duration:1.5,
    delay:10,
    opacity:0,
    x:20,
    y:30,
    scrollTrigger:".parent .img1,.img2,.img3,.img4,.img5,.img6,.img7,.img8,.img9"
})
gsap.from(".people div",{
    duration:1.5,
    delay:2,
    opacity:0,
    stagger:0.5,
    scrollTrigger:".people div"
})
gsap.from(".mid h1,p",{
    duration:1.5,
    delay:2,
    opacity:0,
    scale:0.5,
    scrollTrigger:".mid h1,p"
})
gsap.from(".dec div",{
    duration:1.5,
    delay:2,
    opacity:0,
    stagger:0.5,
    scrollTrigger:".dec div"
})
gsap.from("#contact div",{
    duration:1.5,
    delay:2,
    opacity:0,
    stagger:0.5,
    scrollTrigger:"#contact div"
})
gsap.from(".bottom",{
    duration:1.5,
    delay:2,
    opacity:0,
    scale:0.5,
    scrollTrigger:".bottom"
})