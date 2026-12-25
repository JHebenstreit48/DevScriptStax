import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const GuardedMixinsLogic = () => {
  const markdownFilePath = 'FrontEnd/CSS/Tools/Preprocessors/Less/Advanced/BestPractices/GuardedMixinsLogic';

  return (
    <>
      <PageLayout>
        <PageTitle title="Guarded Mixins & Logic" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default GuardedMixinsLogic;
