import { motion, useScroll, useTransform } from "motion/react";
import "./App.css";
import glassesMask from "./assets/Glasses.Mask.png";
import glasses from "./assets/Glasses.png";
import background from "./assets/nature_background.jpg";
import "./styles/parallax.css";

function App() {
    const { scrollY } = useScroll();

    // const springConfig = { damping: 15, stiffness: 100, mass: 0.2 };

    const glassesY = useTransform(scrollY, [0, 1000], [0, 500], { clamp: true });

    const bgY = useTransform(scrollY, [0, 1000], [0, 300], { clamp: true });

    return (
        <>
            <div className="parallax">
                <motion.img className="background" src={background} alt="Background" style={{ y: bgY }} />

                {
                    // here i used some hardcoded values, should have named then in variable.
                    // maybe in future someday i will do
                }
                <motion.div
                    className="backgroundBlur"
                    style={{
                        y: bgY,
                        WebkitMaskImage: `url(${glassesMask})`,
                        maskImage: `url(${glassesMask})`,

                        WebkitMaskPosition: useTransform(scrollY, [0, 1000], ["center 0px", `center ${500 - 300}px`], {
                            clamp: true,
                        }),
                        maskPosition: useTransform(scrollY, [0, 1000], ["center 0px", `center ${500 - 300}px`], {
                            clamp: true,
                        }),
                    }}
                >
                    <img src={background} alt="Blurred Background" className="w-full h-full object-cover" />
                </motion.div>
                <motion.img className="glasses" src={glasses} alt="Glasses" style={{ y: glassesY }} />
            </div>
            <div className="content">
                <p className="text-9xl">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet possimus ad delectus laborum in
                    doloribus debitis, nihil qui labore magnam facere dolor impedit, libero quaerat minus saepe sed
                    repudiandae alias?
                </p>
                <p className="text-9xl">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet possimus ad delectus laborum in
                    doloribus debitis, nihil qui labore magnam facere dolor impedit, libero quaerat minus saepe sed
                    repudiandae alias?
                </p>
                <p className="text-9xl">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet possimus ad delectus laborum in
                    doloribus debitis, nihil qui labore magnam facere dolor impedit, libero quaerat minus saepe sed
                    repudiandae alias?
                </p>
                <p className="text-9xl">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet possimus ad delectus laborum in
                    doloribus debitis, nihil qui labore magnam facere dolor impedit, libero quaerat minus saepe sed
                    repudiandae alias?
                </p>
            </div>
        </>
    );
}

export default App;
