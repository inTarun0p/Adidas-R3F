import { useTexture } from "@react-three/drei"
import { studioTextures } from "./texture"
import * as THREE from "three"

export const MainStudioTextures = () => {
    const  textures = useTexture(studioTextures.main)
    Object.values(textures).forEach((texture) => {
        texture.flipY = false;
        texture.colorSpace = THREE.SRGBColorSpace;
    })
    return textures
}
