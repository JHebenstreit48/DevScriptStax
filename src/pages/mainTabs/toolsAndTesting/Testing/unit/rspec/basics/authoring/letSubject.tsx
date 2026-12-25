import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LetSubject = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/basics/authoring/letSubject';

  return (
    <>
      <PageLayout>
        <PageTitle title="let & subject" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LetSubject;
