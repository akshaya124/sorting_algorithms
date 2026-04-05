
let array = [], steps = [], currentStep = 0, speed = 500;

// ================= ARRAY =================
function generateArray() {
    array = Array.from({length: 8}, () => Math.floor(Math.random()*100)+1);
    steps = [];
    currentStep = 0;
    drawBars({array, active:[], type:""});
}

// ================= DRAW =================
function drawBars(step){
    let container = document.getElementById("bars");
    container.innerHTML = "";

    step.array.forEach((val,i)=>{
        let bar=document.createElement("div");
        bar.className="bar";
        bar.style.height=val*3+"px";
        bar.style.background="#38bdf8";

        if(step.active?.includes(i)){
            if(step.type==="compare") bar.style.background="yellow";
            if(step.type==="swap") bar.style.background="red";
            if(step.type==="shift") bar.style.background="orange";
            if(step.type==="insert") bar.style.background="purple";
        }

        bar.innerText=val;
        container.appendChild(bar);
    });

    explain(step);
    document.getElementById("stepCount").innerText=`Step ${currentStep}/${steps.length}`;
}

// ================= EXPLANATION =================
function explain(step){
    let e=document.getElementById("explanation");
    if(!step.values) return;

    let [a,b]=step.values;
    if(step.type==="compare") e.innerText=`Comparing ${a} & ${b}`;
    if(step.type==="swap") e.innerText=`${a} > ${b} → swapping`;
    if(step.type==="shift") e.innerText=`Shifting ${a}`;
    if(step.type==="insert") e.innerText=`Inserted ${a}`;
}

// ================= BUBBLE =================
function bubbleSteps(arr){
    let t=[...arr]; steps=[];
    for(let i=0;i<t.length;i++){
        for(let j=0;j<t.length-i-1;j++){
            steps.push({array:[...t],active:[j,j+1],type:"compare",values:[t[j],t[j+1]]});
            if(t[j]>t[j+1]){
                [t[j],t[j+1]]=[t[j+1],t[j]];
                steps.push({array:[...t],active:[j,j+1],type:"swap",values:[t[j],t[j+1]]});
            }
        }
    }
}

// ================= SELECTION =================
function selectionSteps(arr){
    let t=[...arr]; steps=[];
    for(let i=0;i<t.length;i++){
        let min=i;
        for(let j=i+1;j<t.length;j++){
            steps.push({array:[...t],active:[j,min],type:"compare",values:[t[j],t[min]]});
            if(t[j]<t[min]) min=j;
        }
        [t[i],t[min]]=[t[min],t[i]];
        steps.push({array:[...t],active:[i,min],type:"swap",values:[t[i],t[min]]});
    }
}

// ================= INSERTION =================
function insertionSteps(arr){
    let t=[...arr]; steps=[];
    for(let i=1;i<t.length;i++){
        let key=t[i],j=i-1;
        while(j>=0 && t[j]>key){
            steps.push({array:[...t],active:[j,j+1],type:"compare",values:[t[j],key]});
            t[j+1]=t[j];
            steps.push({array:[...t],active:[j,j+1],type:"shift",values:[t[j],key]});
            j--;
        }
        t[j+1]=key;
        steps.push({array:[...t],active:[j+1],type:"insert",values:[key]});
    }
}

// ================= QUICK =================
function quickSteps(arr){
    steps=[]; let t=[...arr];
    function qs(l,r){
        if(l>=r) return;
        let pivot=t[r],i=l;
        for(let j=l;j<r;j++){
            steps.push({array:[...t],active:[j,r],type:"compare",values:[t[j],pivot]});
            if(t[j]<pivot){
                [t[i],t[j]]=[t[j],t[i]];
                steps.push({array:[...t],active:[i,j],type:"swap",values:[t[i],t[j]]});
                i++;
            }
        }
        [t[i],t[r]]=[t[r],t[i]];
        qs(l,i-1); qs(i+1,r);
    }
    qs(0,t.length-1);
}

// ================= MERGE =================
function mergeSteps(arr){
    steps=[]; let t=[...arr];
    function ms(l,r){
        if(l>=r) return;
        let m=(l+r)>>1;
        ms(l,m); ms(m+1,r);

        let left=t.slice(l,m+1),right=t.slice(m+1,r+1);
        let i=0,j=0,k=l;

        while(i<left.length && j<right.length){
            steps.push({array:[...t],active:[k],type:"compare",values:[left[i],right[j]]});
            t[k++]=left[i]<=right[j]?left[i++]:right[j++];
            steps.push({array:[...t],active:[k-1],type:"swap"});
        }
        while(i<left.length) t[k++]=left[i++];
        while(j<right.length) t[k++]=right[j++];
    }
    ms(0,t.length-1);
}

// ================= HEAP =================
function heapSteps(arr){
    steps=[]; let t=[...arr];
    let n=t.length;

    function heapify(n,i){
        let l=2*i+1,r=2*i+2,largest=i;
        if(l<n && t[l]>t[largest]) largest=l;
        if(r<n && t[r]>t[largest]) largest=r;
        if(largest!==i){
            [t[i],t[largest]]=[t[largest],t[i]];
            steps.push({array:[...t],active:[i,largest],type:"swap"});
            heapify(n,largest);
        }
    }

    for(let i=n/2-1;i>=0;i--) heapify(n,i);

    for(let i=n-1;i>0;i--){
        [t[0],t[i]]=[t[i],t[0]];
        steps.push({array:[...t],active:[0,i],type:"swap"});
        heapify(i,0);
    }
}

// ================= SET =================
function setAlgorithm(algo){
    currentStep=0;

    if(algo==="bubble") bubbleSteps(array);
    if(algo==="selection") selectionSteps(array);
    if(algo==="insertion") insertionSteps(array);
    if(algo==="quick") quickSteps(array);
    if(algo==="merge") mergeSteps(array);
    if(algo==="heap") heapSteps(array);

    updateAlgoInfo(algo);
    drawBars(steps[0]);
}

// ================= INFO =================

function updateAlgoInfo(algo) {
    let el = document.getElementById("algoInfo");

    if (algo === "bubble") {
        el.innerHTML = `
        <h3>🟢 Bubble Sort</h3>
        <p><b>Idea:</b> Swap adjacent elements</p>
        <p><b>Time:</b> Best O(n), Worst O(n²)</p>
        <p>If no swaps occur in a pass, we can stop early </p>
        <p><b>Space:</b> O(1)</p>
        <p><b>Iterations:</b>n-1 passes</p>
        <p><b>Use:</b> Small datasets</p>
        <p><b>Interview:</b> Easy but inefficient</p>
        `;
    }

    if (algo === "selection") {
        el.innerHTML = `
        <h3>🟡 Selection Sort</h3>
        <p><b>Idea:</b> Find minimum and place</p>
        <p><b>Time:</b> O(n²) always</p>
        <p><b>Space:</b> O(1)</p>
        <p><b>Iterations:</b> n selections</p>
        <p><b>Use:</b> Memory limited systems</p>
        <p><b>Interview:</b> Less swaps</p>
        `;
    }

    if (algo === "insertion") {
        el.innerHTML = `
        <h3>🔵 Insertion Sort</h3>
        <p><b>Idea:</b> Insert into sorted part</p>
        <p><b>Time:</b> Best O(n), Worst O(n²)</p>
        <p><b>Space:</b> O(1)</p>
        <p><b>Iterations:</b> depends on shifts</p>
        <p><b>Use:</b> Nearly sorted arrays</p>
        <p><b>Interview:</b> Very important</p>
        `;
    }

    if (algo === "quick") {
        el.innerHTML = `
        <h3>⚡ Quick Sort</h3>
        <p><b>Idea:</b> Divide using pivot</p>
        <p><b>Time:</b> Best O(n log n), Worst O(n²)</p>
        <p><b>Space:</b> O(log n)</p>
        <p><b>Iterations:</b> recursive</p>
        <p><b>Use:</b> Fast in practice</p>
        <p><b>Interview:</b> Most asked</p>
        `;
    }

    if (algo === "merge") {
        el.innerHTML = `
        <h3>🔀 Merge Sort</h3>
        <p><b>Idea:</b> Divide & merge</p>
        <p><b>Time:</b> O(n log n)</p>
        <p><b>Space:</b> O(n)</p>
        <p><b>Iterations:</b> log n levels</p>
        <p><b>Use:</b> Stable sorting</p>
        <p><b>Interview:</b> Important concept</p>
        `;
    }

    if (algo === "heap") {
        el.innerHTML = `
        <h3>🌳 Heap Sort</h3>
        <p><b>Idea:</b> Use heap structure</p>
        <p><b>Time:</b> O(n log n)</p>
        <p><b>Space:</b> O(1)</p>
        <p><b>Iterations:</b> heapify + extract</p>
        <p><b>Use:</b> Priority queues</p>
        <p><b>Interview:</b> Moderate difficulty</p>
        `;
    }
}



// ================= CONTROLS =================
function nextStep(){ if(currentStep<steps.length-1){currentStep++;drawBars(steps[currentStep]);}}
function prevStep(){ if(currentStep>0){currentStep--;drawBars(steps[currentStep]);}}
function autoPlay(){ if(currentStep<steps.length-1){nextStep();setTimeout(autoPlay,speed);} }
function changeSpeed(v){ speed=v; }

generateArray();

