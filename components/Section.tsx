import {motion} from 'framer-motion';


export default function Section({component}: any){

    return(
        <motion.div
            initial="hidden"
            whileInView="visible"
            // viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            variants={{
                visible: { opacity: 1},
                hidden: { opacity: 0}
            }}
        >
            {component}
        </motion.div>
    )
}