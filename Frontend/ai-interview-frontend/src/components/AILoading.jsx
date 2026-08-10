import "./../styles/aiLoading.css";

import { HiSparkles } from "react-icons/hi2";
import { useEffect, useState } from "react";

function AILoading() {

    const steps = [

        "Reading interview history",

        "Evaluating technical knowledge",

        "Generating AI insights",

        "Preparing visual dashboard"

    ];

    const [step, setStep] = useState(0);

    useEffect(() => {

        const timer = setInterval(() => {

            setStep(prev => {

                if(prev < steps.length - 1){

                    return prev + 1;

                }

                return prev;

            });

        },1800);

        return () => clearInterval(timer);

    },[]);

    const progress=((step+1)/steps.length)*100;

    return(

        <div className="loading-page">

            <div className="loading-card">

                <div className="loading-icon">

                    <HiSparkles/>

                </div>

                <h1>

                    AI Interview Coach

                </h1>

                <p>

                    Generating your analytics report

                </p>

                <span>

                    We're analyzing your interview performance.
                    This usually takes 5–10 seconds.

                </span>

                <div className="progress-bar">

                    <div

                        className="progress-fill"

                        style={{width:`${progress}%`}}

                    />

                </div>

                <div className="progress-text">

                    {Math.round(progress)}%

                </div>

                <div className="steps">

                    {

                        steps.map((item,index)=>(

                            <div

                                key={index}

                                className={
                                    index===step
                                    ?
                                    "step active"
                                    :
                                    index<step
                                    ?
                                    "step done"
                                    :
                                    "step"
                                }

                            >

                                {

                                    index<step

                                    ?

                                    "✓"

                                    :

                                    index===step

                                    ?

                                    "●"

                                    :

                                    "○"

                                }

                                {item}

                            </div>

                        ))

                    }

                </div>

                <small>

                    Please don't close this window.

                </small>

            </div>

        </div>

    );

}

export default AILoading;