import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Recommended = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/extensions/recommended';

  return (
    <>
      <PageLayout>
        <PageTitle title="Recommended Extensions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Recommended;
