
import React from 'react';
import { PIPE_WIDTH, PIPE_GAP, COLORS } from '../constants';
import { PipeData } from '../types';

interface PipeProps {
  data: PipeData;
  screenHeight: number;
}

const Pipe: React.FC<PipeProps> = ({ data, screenHeight }) => {
  return (
    <>
      {/* Top Pipe */}
      <div 
        className="absolute"
        style={{
          left: `${data.x}px`,
          top: 0,
          width: `${PIPE_WIDTH}px`,
          height: `${data.topHeight}px`,
          backgroundColor: COLORS.pipe,
          borderBottom: '4px solid #558022',
          borderLeft: '4px solid #91d83d',
          borderRight: '4px solid #558022',
        }}
      >
        <div className="absolute bottom-0 left-[-4px] w-[68px] h-6 border-4 border-[#558022]" style={{backgroundColor: COLORS.pipe}}></div>
      </div>

      {/* Bottom Pipe */}
      <div 
        className="absolute"
        style={{
          left: `${data.x}px`,
          top: `${data.topHeight + PIPE_GAP}px`,
          width: `${PIPE_WIDTH}px`,
          height: `${screenHeight - (data.topHeight + PIPE_GAP)}px`,
          backgroundColor: COLORS.pipe,
          borderTop: '4px solid #558022',
          borderLeft: '4px solid #91d83d',
          borderRight: '4px solid #558022',
        }}
      >
        <div className="absolute top-0 left-[-4px] w-[68px] h-6 border-4 border-[#558022]" style={{backgroundColor: COLORS.pipe}}></div>
      </div>
    </>
  );
};

export default Pipe;
