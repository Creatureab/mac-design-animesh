//14 and 16'
import { PresentationControls } from "@react-three/drei";
import { useRef } from "react";
import MacBookModel16 from "@/components/model/Macbook-16"
import MacBookModel14 from "@/components/model/Macbook-14"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import * as THREE from "three";
import useMacBookPro from "@/store";

const ANIMATION_DURATION = 1;
const OFFSET_DISTANCE = 5;
const SCALE_LARGE_DESKTOP = 0.08;
const SCALE_LARGE_MOBILE = 0.05;

const fadeMeshs = (group: THREE.Group | null, opacity: number) => {
    if (!group) return;

    group.traverse((child: any) => {
        if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            if (mesh.material) {
                const material = mesh.material as THREE.MeshStandardMaterial;
                material.transparent = true;
                gsap.to(material, {
                    opacity,
                    duration: ANIMATION_DURATION
                })
            }
        }
    })
}

const moveGroup = (group: THREE.Group | null, x: number) => {
    if (!group) return;
    gsap.to(group.position, {
        x,
        duration: ANIMATION_DURATION
    })
}

interface Props {
    scale: number;
    isMobile: boolean;
}

const ModelSwitcher = ({ scale, isMobile }: Props) => {
    const { color } = useMacBookPro();
    const smallMacBookref = useRef<THREE.Group>(null);
    const LargeMacBookref = useRef<THREE.Group>(null);

    const controlConfig = {
        snap: true,
        speed: 1,
        zoom: 1,
        polar: [-Math.PI, Math.PI] as [number, number],
        azimuth: [-Infinity, Infinity] as [number, number],
        config: {
            mass: 1,
            tension: 0,
            friction: 26,
        }
    }

    const showLargeMacBook = scale === SCALE_LARGE_DESKTOP || scale === SCALE_LARGE_MOBILE;

    useGSAP(() => {
        if (showLargeMacBook) {
            moveGroup(smallMacBookref.current, -OFFSET_DISTANCE)
            moveGroup(LargeMacBookref.current, 0)
            fadeMeshs(smallMacBookref.current, 0)
            fadeMeshs(LargeMacBookref.current, 1)
        } else {
            moveGroup(smallMacBookref.current, 0)
            moveGroup(LargeMacBookref.current, OFFSET_DISTANCE)
            fadeMeshs(smallMacBookref.current, 1)
            fadeMeshs(LargeMacBookref.current, 0)
        }
    }, [scale])

    return (
        <>
            <PresentationControls {...controlConfig}>
                <group ref={LargeMacBookref}>
                    <MacBookModel16 scale={isMobile ? 0.5 : 0.08} />
                </group>
            </PresentationControls>
            <PresentationControls {...controlConfig}>
                <group ref={smallMacBookref}>
                    <MacBookModel14 scale={isMobile ? 0.3 : 0.06} />
                </group>
            </PresentationControls>
        </>
    )
}

export default ModelSwitcher