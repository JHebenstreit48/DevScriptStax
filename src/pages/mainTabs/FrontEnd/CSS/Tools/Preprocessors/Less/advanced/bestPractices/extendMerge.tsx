import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ExtendMerge = () => {
  const markdownFilePath = 'FrontEnd/CSS/Tools/Preprocessors/Less/Advanced/BestPractices/ExtendMerge';

  return (
    <>
      <PageLayout>
        <PageTitle title="Extend & Merge" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ExtendMerge;
