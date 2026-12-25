import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Installing = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/extensions/installing';

  return (
    <>
      <PageLayout>
        <PageTitle title="Installing Extensions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Installing;
