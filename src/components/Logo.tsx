import wordmark from '../assets/img/wordmark.svg';

const Logo: React.FC = (): React.JSX.Element => {
  return (
    <img
      className='h-6 max460:h-5 max-[360px]:h-4!'
      src={wordmark}
      alt='OnlyReflections'
    />
  );
};

export default Logo;
