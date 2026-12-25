import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Profiles = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/workspaces/profiles';

  return (
    <>
      <PageLayout>
        <PageTitle title="Profiles" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Profiles;
