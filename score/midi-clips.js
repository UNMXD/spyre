/* Standard MIDI file note reader: PPQ formats 0 and 1, project tempo. */
window.ReactMIDI={parse:function(bytes){
 const a=new Uint8Array(bytes),v=new DataView(bytes),str=(p,n)=>String.fromCharCode(...a.subarray(p,p+n));
 if(a.length<14||str(0,4)!=='MThd')throw Error('Invalid MIDI file');
 const format=v.getUint16(8),count=v.getUint16(10),ppq=v.getUint16(12);if(format>1||ppq&32768||!ppq)throw Error('Only format 0/1 PPQ MIDI files are supported');
 let p=8+v.getUint32(4),notes=[],last=0;
 for(let tr=0;tr<count;tr++){if(p+8>a.length||str(p,4)!=='MTrk')throw Error('Invalid MIDI track');const end=p+8+v.getUint32(p+4);p+=8;if(end>a.length)throw Error('Truncated MIDI track');let time=0,status=0,held=new Map();
 const vlq=()=>{let n=0;for(let i=0;i<4&&p<end;i++){let b=a[p++];n=(n<<7)|(b&127);if(!(b&128))return n}throw Error('Invalid MIDI variable length')};
 while(p<end){time+=vlq();let b=a[p];if(b>=128){status=b;p++}else if(status<128||status>=240)throw Error('Invalid MIDI running status');if(status===255){p++;const size=vlq();p+=size;continue}if(status===240||status===247){const size=vlq();p+=size;continue}if(status>=240)throw Error('Unsupported MIDI event');const type=status&240,ch=status&15,k=a[p++],vel=type===192||type===208?0:a[p++];if(type===144&&vel){const key=ch*128+k;let q=held.get(key)||[];q.push({pitch:k,at:time/ppq,velocity:vel/127});held.set(key,q)}else if(type===128||type===144){let q=held.get(ch*128+k);if(q?.length){const n=q.shift();n.len=Math.max(1/ppq,time/ppq-n.at);notes.push(n);last=Math.max(last,n.at+n.len)}}if(notes.length>10000)throw Error('MIDI file exceeds 10,000 notes')}
 p=end;
 }
 return {notes:notes.sort((a,b)=>a.at-b.at),beats:Math.max(4,Math.ceil(last/4)*4)};
}};
