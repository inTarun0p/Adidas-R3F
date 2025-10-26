import * as THREE from "three"

export const createMaterials = (textures) => {
    const materials = {}
    Object.entries(textures).forEach(([key, value]) => {
        materials[key] = new THREE.MeshBasicMaterial({map:value})
    })
    return materials
}