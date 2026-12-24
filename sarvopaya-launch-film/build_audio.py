import subprocess
A='audio/'
cues=[('tick',t,-8) for t in [.35,.95,1.55,2.15,2.75,6.9,7.9,8.9,9.9,11.8,13.0,14.2,15.4,17.6,17.9,18.2,18.5,18.8,21.9]]
cues+=[('whoosh',t,-6) for t in [3.1,6.3,11.3,16.3,20.3]]
cues+=[('rise',.6,-10),('impact',3.4,-2),('impact',16.8,-5),('chime',5.2,-8),('chime',10.5,-8),('chime',21.1,-6)]
ins=['-i',A+'bed.wav']; fl=['[0]atrim=0:25.5,afade=t=in:d=1,afade=t=out:st=23.5:d=2,volume=-20dB[b]']; labels=['[b]']
for i,(n,t,db) in enumerate(cues,1):
    ins+=['-i',f'{A}{n}.wav']; ms=int(t*1000)
    fl.append(f'[{i}]aformat=channel_layouts=stereo,adelay={ms}|{ms},volume={db}dB[a{i}]'); labels.append(f'[a{i}]')
fl.append(''.join(labels)+f'amix=inputs={len(labels)}:normalize=0:duration=longest,atrim=0:25.5,alimiter=limit=0.89[m]')
subprocess.run(['ffmpeg','-y','-loglevel','error',*ins,'-filter_complex',';'.join(fl),'-map','[m]','-ar','48000','audio/mix.wav'],check=True)
