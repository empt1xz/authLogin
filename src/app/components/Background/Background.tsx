import Style from './background.module.css'
export default function Background () {
    return (
        <>
            <main className={Style.containerBackground}>
               <span className={Style.orb} id={Style.top}></span>
               <span className={Style.orb} id={Style.middle}></span>
               <span className={Style.orb} id={Style.bottom}></span>
            </main>
        </>
    )
}