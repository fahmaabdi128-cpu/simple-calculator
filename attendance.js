const attendance = [1,0,1,1,0,1,0,1,1,0];
// 1 = present, 0 = Absent

function analyzeattendance(attendancelist){

    let present = 0;
    let absent = 0;
    for (let item = 0; item < attendancelist.length; item++){
        if (attendancelist[item] ===1){
            present = present + 1;
        }else if (attendancelist[item] === 0) {
            absent = absent + 1;
        } else {
            console.log("invalid record");
        }
            
        }
    }
  const totaldays = attendancelist.length;
  const percentage = (present/ totaldays) * 100;
}

let status;
if (percentage >= 80) {
    status = "execellent";
}else if (percentage >=60){
    status = "ok";
}else {
    status = "poor";
}

return {
    totaldays: totaldays,
    present: present,
    absent: absent,
    percentage: percentage,
    status: status,

    // Arrow function
    const printreport = (report) => {
        console.log(report.totaldays);
        console.log(report. presen);
        console.log(report.absent);
        console.log(report.percentage);
        console.log(report.status);
    };