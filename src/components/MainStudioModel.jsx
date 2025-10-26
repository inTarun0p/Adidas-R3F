import React, { useRef, useState } from 'react'
import { OrbitControls, useGLTF ,useTexture} from '@react-three/drei'
import * as THREE from "three"
import { createMaterials } from '@/lib/material'
import { MainStudioTextures } from '@/lib/useTextures'
import { useGSAP } from '@gsap/react'
import gsap from "gsap"
export function MainStudioModel(props) {
  const { nodes } = useGLTF('/models/main/MainStudio.glb')

   const texture = MainStudioTextures()
   const materials = createMaterials(texture)
  const [envMaterial,setEnvMaterial] = useState(materials.defaultStudio)
  const meshRef = useRef([])
  const shirts = [{
     geometry: nodes.Shirt_White.geometry,
        position:[0.65, 0.7, -0.45],
        rotation:[0, Math.PI / 9, 0],
         material:materials.whiteShirt,
         hoverMat: materials.whiteStudio,
         slug:"white"
  },{
    geometry: nodes.Shirt_Sport.geometry,
        position:[0, 0.7, 0],
        rotation:[0, Math.PI / 1, 0],
        material:materials.sportShirt,
        hoverMat: materials.redStudio,
        slug:"red"
  },{
    geometry: nodes.Shirt_Gray.geometry,
        position:[-0.65, 0.7, -0.45],
        rotation:[0, -Math.PI / 9, 0],
        material:materials.grayShirt,
        hoverMat: materials.grayStudio,
        slug:"gray"
  }]


   const tlRef = useRef([])
   useGSAP(()=>{
    if(!meshRef.current) return;
    meshRef.current.forEach((mesh,index)=>{
      if(!mesh) return;
      tlRef.current[index] = gsap.timeline({paused:true}).to(mesh.rotation,{
        y:0,
        duration:1,
        ease:"power2.inOut"
      }).to(mesh.scale,{
        x:1.1,
        y:1.1,
        z:1.1,
        duration:1,
        ease:"power2.inOut"
      },"<")
    })
  })
     const enterHandler = (material,index) => {
    document.body.style.cursor = 'pointer'
    setEnvMaterial(material)
    tlRef.current[index].play()
   }
   const leaveHandler = (index) => {
    document.body.style.cursor = 'default'
    tlRef.current[index].reverse()
   }
  return (
    <group dispose={null}>

      <mesh
      
        geometry={nodes.Environment.geometry}
        material={envMaterial}
      />
     {
      shirts.map((shirt,index)=>{ 
        return(
          <mesh
          ref={(m)=>{
            if(!m) return
            meshRef.current[index]=m
          }}
          key={index}
          geometry={shirt.geometry}
          position={shirt.position}
          rotation={shirt.rotation}
          material={shirt.material}
          onPointerEnter={()=>enterHandler(shirt.hoverMat,index)}
          onPointerLeave={()=>leaveHandler(index)}
          />
        )
      })
     }
      <mesh
        geometry={nodes.Hitbox.geometry}
        scale={[2.52, 1, 1]}
        visible={false}
        // material={new THREE.MeshBasicMaterial({map:texture.defaultStudio})}
        onPointerLeave={()=>setEnvMaterial(materials.defaultStudio)}

      />
    </group>
  )
}

useGLTF.preload('/models/main/MainStudio.glb')